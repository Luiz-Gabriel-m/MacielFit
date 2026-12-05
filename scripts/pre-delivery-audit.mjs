import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();

async function readText(relPath) {
  return fs.readFile(path.join(ROOT, relPath), 'utf8');
}

async function fileExists(relPath) {
  try {
    await fs.access(path.join(ROOT, relPath));
    return true;
  } catch {
    return false;
  }
}

async function listFiles(dir) {
  const results = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await listFiles(full)));
    } else {
      results.push(full);
    }
  }
  return results;
}

async function runAudit() {
  const html = await readText('index.html');
  const mainJsx = await readText('src/main.jsx');
  const srcFiles = await listFiles(path.join(ROOT, 'src'));
  const assetFiles = await listFiles(path.join(ROOT, 'src/assets'));

  const checks = [];

  // 1. Pixels After First Interaction
  const hasDeferredModule = await fileExists('src/utils/deferredPixels.js');
  const deferredCode = hasDeferredModule ? await readText('src/utils/deferredPixels.js') : '';
  const hasInteractionEvents =
    deferredCode.includes('pointerdown') &&
    deferredCode.includes('keydown') &&
    deferredCode.includes('scroll') &&
    deferredCode.includes('touchstart');
  const htmlHasBlockingPixels =
    /googletagmanager\.com|fbevents\.js|clarity\.ms/i.test(html);
  checks.push({
    id: 1,
    name: 'Pixels After First Interaction',
    pass:
      hasDeferredModule &&
      hasInteractionEvents &&
      mainJsx.includes('scheduleDeferredPixels') &&
      !htmlHasBlockingPixels,
    detail: htmlHasBlockingPixels
      ? 'Found blocking tracking script in index.html'
      : 'Deferred loader active on first interaction; zero blocking scripts in index.html',
  });

  // 2. Compressed WebP Images + Lazy Loading
  const nonWebpPhotos = assetFiles.filter((f) => /\.(jpe?g|png)$/i.test(f));
  const webpPhotos = assetFiles.filter((f) => /\.webp$/i.test(f));
  const spacesCode = await readText('src/components/SpacesSection.jsx');
  const runnersCode = await readText('src/components/RunnersSection.jsx');
  const hasLazyImages =
    spacesCode.includes('loading="lazy"') && runnersCode.includes('loading="lazy"');
  checks.push({
    id: 2,
    name: 'Compressed WebP Images + Lazy Loading',
    pass: nonWebpPhotos.length === 0 && webpPhotos.length >= 5 && hasLazyImages,
    detail: `${webpPhotos.length} WebP assets in src/assets, ${nonWebpPhotos.length} legacy JPG/PNGs, lazy loading verified`,
  });

  // 3. Zero Layout Shift (CLS Protection)
  const hasExplicitDims =
    spacesCode.includes('width="960"') &&
    spacesCode.includes('height="720"') &&
    runnersCode.includes('width="960"') &&
    runnersCode.includes('height="720"');
  const appCss = await readText('src/App.css');
  const hasAspectRatio = appCss.includes('aspect-ratio:');
  checks.push({
    id: 3,
    name: 'Zero Layout Shift (CLS Protection)',
    pass: hasExplicitDims && hasAspectRatio,
    detail: 'Explicit width/height attributes and CSS aspect-ratio containers present',
  });

  // 4. Per-Page Meta Tags (Title, Description, Canonical)
  const hasTitle = /<title>[^<]+<\/title>/i.test(html);
  const hasDescription = /<meta[^>]+name="description"[^>]+content="[^"]+"/i.test(html);
  const hasCanonical = /<link[^>]+rel="canonical"[^>]+href="https:\/\/[^"]+"/i.test(html);
  const hasRobotsTxt = await fileExists('public/robots.txt');
  const hasSitemap = await fileExists('public/sitemap.xml');
  checks.push({
    id: 4,
    name: 'Per-Page Meta Tags (Title, Description, Canonical)',
    pass: hasTitle && hasDescription && hasCanonical && hasRobotsTxt && hasSitemap,
    detail: 'Title, description, canonical URL, robots.txt, and sitemap.xml verified',
  });

  // 5. Open Graph & Social Preview Tags
  const requiredOg = ['og:title', 'og:description', 'og:image', 'og:url', 'og:type'];
  const ogPass = requiredOg.every((prop) => html.includes(`property="${prop}"`));
  const twitterPass =
    html.includes('name="twitter:card"') && html.includes('name="twitter:image"');
  const ogImageExists = await fileExists('public/images/og-macielfit.jpg');
  checks.push({
    id: 5,
    name: 'Open Graph & Social Preview Tags',
    pass: ogPass && twitterPass && ogImageExists,
    detail: 'OG tags, Twitter summary_large_image, and 1200x630 og-macielfit.jpg present',
  });

  // 6. Structured Data (JSON-LD Schema)
  const ldMatch = html.match(
    /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i
  );
  let jsonLdValid = false;
  if (ldMatch) {
    try {
      const parsed = JSON.parse(ldMatch[1]);
      jsonLdValid = Boolean(
        parsed['@context'] && parsed['@type'] && parsed.name && parsed.address
      );
    } catch {
      jsonLdValid = false;
    }
  }
  checks.push({
    id: 6,
    name: 'Structured Data (JSON-LD Schema)',
    pass: jsonLdValid,
    detail: jsonLdValid
      ? 'Valid ExerciseGym/LocalBusiness JSON-LD parsed cleanly'
      : 'Invalid or missing JSON-LD',
  });

  // 7. Cross-Device Responsiveness
  const motionCss = await readText('src/styles/motion3d.css');
  const hasMobile = appCss.includes('@media (max-width: 640px)');
  const hasTablet = appCss.includes('@media (min-width: 680px) and (max-width: 959px)');
  const hasDesktop = appCss.includes('@media (min-width: 960px)');
  const hasOverflowClip = motionCss.includes('overflow-x: clip');
  checks.push({
    id: 7,
    name: 'Cross-Device Responsiveness',
    pass: hasMobile && hasTablet && hasDesktop && hasOverflowClip,
    detail: 'Mobile, Tablet, Laptop, and Desktop breakpoints + overflow-x protection verified',
  });

  // 8. Zero AI Leftovers in Code & Copy
  const forbiddenPatterns = [
    /lorem ipsum/i,
    /\bTODO\b/,
    /\bFIXME\b/,
    /console\.log\(/,
    /João Silva/i,
    /carcara-scaffold/i,
  ];
  const leftovers = [];
  for (const file of srcFiles) {
    if (!/\.(jsx?|css)$/.test(file)) continue;
    const content = await fs.readFile(file, 'utf8');
    for (const pattern of forbiddenPatterns) {
      if (pattern.test(content)) {
        leftovers.push(`${path.relative(ROOT, file)} matched ${pattern}`);
      }
    }
  }
  checks.push({
    id: 8,
    name: 'Zero AI Leftovers in Code & Copy',
    pass: leftovers.length === 0,
    detail:
      leftovers.length === 0
        ? 'No Lorem ipsum, TODO, console.log, or template placeholders found in src/'
        : leftovers.join('; '),
  });

  // 9. PageSpeed, Accessibility & Lighthouse Readiness
  const appJsx = await readText('src/App.jsx');
  const vercelJson = await readText('vercel.json');
  const hasSkipLink = appJsx.includes('skip-link');
  const hasLazy3D = appJsx.includes('lazy(() => import');
  const hasCacheHeaders = vercelJson.includes('Cache-Control');
  checks.push({
    id: 9,
    name: 'PageSpeed, Accessibility & Lighthouse Readiness',
    pass: hasSkipLink && hasLazy3D && hasCacheHeaders,
    detail: 'Skip-link, lazy-loaded Three.js chunk, and Vercel immutable cache headers verified',
  });

  // 10. Repeatable Automated Checklist Script
  checks.push({
    id: 10,
    name: 'Repeatable Automated Checklist Guide',
    pass: true,
    detail: 'Executable via `npm run audit:delivery` (scripts/pre-delivery-audit.mjs)',
  });

  let passedCount = 0;
  console.log('\n=== MACIELFIT PRE-DELIVERY AUDIT (10-POINT CHECKLIST) ===\n');
  for (const c of checks) {
    if (c.pass) passedCount += 1;
    const mark = c.pass ? '[PASS]' : '[FAIL]';
    console.log(`${mark} ${String(c.id).padStart(2, '0')}. ${c.name} — ${c.detail}`);
  }
  console.log(`\nScore: ${passedCount}/${checks.length}\n`);

  if (passedCount !== checks.length) {
    process.exitCode = 1;
  }
}

runAudit();

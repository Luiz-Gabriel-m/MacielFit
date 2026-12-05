import { useId } from 'react';

export default function BrandLogo({ size = 'md', showTagline = false }) {
  const uid = useId();
  const goldId = `mf-gold-${uid}`;
  const aquaId = `mf-aqua-${uid}`;

  return (
    <span className={`brand-logo brand-logo--${size}`}>
      <svg
        className="brand-logo__svg"
        width="278"
        height="86"
        viewBox="0 0 278 86"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="MacielFit Academia"
      >
        <defs>
          <linearGradient id={goldId} x1="12" y1="10" x2="255" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fee86b" />
            <stop offset="52%" stopColor="#f3c41e" />
            <stop offset="100%" stopColor="#c79110" />
          </linearGradient>
          <linearGradient id={aquaId} x1="168" y1="12" x2="262" y2="72" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#52f0e6" />
            <stop offset="55%" stopColor="#1cc4c6" />
            <stop offset="100%" stopColor="#0d8fa1" />
          </linearGradient>
        </defs>

        {/* MACIEL em dourado / amarelo-ouro */}
        <text
          x="8"
          y="48"
          fill={`url(#${goldId})`}
          fontFamily="'Barlow Condensed', Impact, sans-serif"
          fontWeight="900"
          fontSize="50"
          letterSpacing="1"
        >
          MACIEL
        </text>

        {/* FIT em verde-água / turquesa */}
        <text
          x="164"
          y="48"
          fill={`url(#${aquaId})`}
          fontFamily="'Barlow Condensed', Impact, sans-serif"
          fontWeight="900"
          fontSize="50"
          letterSpacing="1"
        >
          FIT
        </text>

        {/* ACADEMIA em branco abaixo de MACIEL */}
        <text
          x="10"
          y="67"
          fill="#F6FBFB"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          fontWeight="700"
          fontSize="14.5"
          letterSpacing="3.4"
        >
          ACADEMIA
        </text>

        {/* Arco duplo dinâmico (swoosh interno verde-água + externo dourado) */}
        <path
          d="M235 12C258 21 264 46 244 63C224 79 183 80 154 67C182 73 216 70 234 56C250 43 249 23 235 12Z"
          fill={`url(#${goldId})`}
        />
        <path
          d="M229 17C248 25 252 45 236 58C220 71 186 72 162 62C186 67 214 64 229 52C242 42 241 26 229 17Z"
          fill={`url(#${aquaId})`}
        />
      </svg>

      {showTagline && <span className="brand-logo__tagline">SEU TREINO É AQUI · TOLEDO - MG</span>}
    </span>
  );
}

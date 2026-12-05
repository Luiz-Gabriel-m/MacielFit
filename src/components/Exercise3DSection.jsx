import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const EXERCISES = [
  {
    id: 'squat',
    label: 'Agachamento Livre',
    equipment: 'Barra Olímpica',
    muscles: 'Quadríceps · Glúteos · Core',
    tip: 'Mantenha o peito aberto, joelhos alinhados com a ponta dos pés e desça com controle.',
  },
  {
    id: 'bench',
    label: 'Supino Reto',
    equipment: 'Banco + Barra Olímpica',
    muscles: 'Peitoral · Tríceps · Deltoide Anterior',
    tip: 'Escápulas firmes no banco, pés estáveis no chão e controle na descida até o peito.',
  },
  {
    id: 'press',
    label: 'Desenvolvimento',
    equipment: 'Halteres',
    muscles: 'Ombros (Deltoides) · Tríceps · Core',
    tip: 'Abdômen contraído, cotovelos levemente à frente do tronco e extensão controlada acima da cabeça.',
  },
];

function createCapsuleLimb(radiusTop, radiusBottom, length, material) {
  const geo = new THREE.CapsuleGeometry(
    (radiusTop + radiusBottom) * 0.5,
    Math.max(0.05, length - (radiusTop + radiusBottom)),
    6,
    12
  );
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.y = -length * 0.5;
  return mesh;
}

function createBarbell(goldMat, darkMat, aquaMat) {
  const group = new THREE.Group();

  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 2.05, 14), goldMat);
  bar.rotation.z = Math.PI / 2;
  group.add(bar);

  const plateOffsets = [-0.78, -0.7, 0.7, 0.78];
  plateOffsets.forEach((xPos, idx) => {
    const isOuter = idx === 0 || idx === 3;
    const radius = isOuter ? 0.19 : 0.23;
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 0.045, 22), darkMat);
    plate.rotation.z = Math.PI / 2;
    plate.position.x = xPos;
    group.add(plate);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius - 0.015, 0.008, 8, 22),
      isOuter ? aquaMat : goldMat
    );
    ring.rotation.y = Math.PI / 2;
    ring.position.x = xPos + (xPos > 0 ? 0.024 : -0.024);
    group.add(ring);
  });

  return group;
}

function createDumbbell(goldMat, darkMat, aquaMat) {
  const group = new THREE.Group();

  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.24, 10), goldMat);
  handle.rotation.z = Math.PI / 2;
  group.add(handle);

  [-0.12, 0.12].forEach((xPos) => {
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.075, 6), darkMat);
    head.rotation.z = Math.PI / 2;
    head.position.x = xPos;
    group.add(head);

    const trim = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.007, 6, 6), aquaMat);
    trim.rotation.y = Math.PI / 2;
    trim.position.x = xPos + (xPos > 0 ? 0.039 : -0.039);
    group.add(trim);
  });

  return group;
}

function createBench(darkMat, goldMat) {
  const group = new THREE.Group();

  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 1.32), darkMat);
  pad.position.set(0, 0.44, 0.04);
  group.add(pad);

  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.016, 1.33), goldMat);
  trim.position.set(0, 0.4, 0.04);
  group.add(trim);

  [-0.46, 0.54].forEach((zPos) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.42, 0.07), darkMat);
    leg.position.set(0, 0.21, zPos);
    group.add(leg);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.04, 0.08), darkMat);
    foot.position.set(0, 0.02, zPos);
    group.add(foot);
  });

  return group;
}

export default function Exercise3DSection() {
  const mountRef = useRef(null);
  const [activeId, setActiveId] = useState('squat');
  const [paused, setPaused] = useState(false);
  const [slowMo, setSlowMo] = useState(false);

  const stateRef = useRef({
    activeId: 'squat',
    paused: false,
    slowMo: false,
    resetOrbit: false,
  });

  useEffect(() => {
    stateRef.current.activeId = activeId;
  }, [activeId]);

  useEffect(() => {
    stateRef.current.paused = paused;
  }, [paused]);

  useEffect(() => {
    stateRef.current.slowMo = slowMo;
  }, [slowMo]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 340;
    let isCompactScreen = width < 540;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(isCompactScreen ? 42 : 38, width / height, 0.1, 35);
    camera.position.set(2.3, 1.6, 3.1);

    const maxDpr = isCompactScreen ? 1.25 : 1.5;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const renderer = new THREE.WebGLRenderer({
      antialias: dpr <= 1.25,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Iluminação leve sem shadowMap pesado (zero engasgo na GPU)
    const hemi = new THREE.HemisphereLight(0x8ff5ee, 0x071315, 1.0);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1c2, 1.75);
    keyLight.position.set(3.2, 5.2, 3.8);
    scene.add(keyLight);

    const rimAqua = new THREE.PointLight(0x2cd9d0, 2.4, 9);
    rimAqua.position.set(-2.6, 2.2, -2.2);
    scene.add(rimAqua);

    const rimGold = new THREE.PointLight(0xf3c623, 1.9, 8);
    rimGold.position.set(2.4, 1.4, -2.1);
    scene.add(rimGold);

    // Plataforma circular com sombra de contato leve (0 custo de shadowMap)
    const stageGroup = new THREE.Group();
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(1.52, 1.58, 0.06, 40),
      new THREE.MeshStandardMaterial({ color: 0x081a1d, roughness: 0.5, metalness: 0.35 })
    );
    floor.position.y = -0.03;
    stageGroup.add(floor);

    const contactShadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.62, 28),
      new THREE.MeshBasicMaterial({ color: 0x02080a, transparent: true, opacity: 0.45 })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.003;
    stageGroup.add(contactShadow);

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.53, 0.014, 8, 48),
      new THREE.MeshStandardMaterial({
        color: 0xf3c623,
        emissive: 0x705308,
        roughness: 0.25,
        metalness: 0.85,
      })
    );
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.y = 0.005;
    stageGroup.add(outerRing);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.06, 0.009, 8, 44),
      new THREE.MeshStandardMaterial({
        color: 0x2cd9d0,
        emissive: 0x106a67,
        roughness: 0.3,
        metalness: 0.7,
      })
    );
    innerRing.rotation.x = Math.PI / 2;
    innerRing.position.y = 0.006;
    stageGroup.add(innerRing);
    scene.add(stageGroup);

    // Materiais do atleta e equipamentos
    const bodyBaseMat = new THREE.MeshStandardMaterial({
      color: 0x18343a,
      roughness: 0.38,
      metalness: 0.32,
    });
    const jointMat = new THREE.MeshStandardMaterial({
      color: 0xf3c623,
      roughness: 0.28,
      metalness: 0.8,
    });
    const chestMat = bodyBaseMat.clone();
    const shoulderMat = bodyBaseMat.clone();
    const legMat = bodyBaseMat.clone();

    const goldMetal = new THREE.MeshStandardMaterial({
      color: 0xf6cf3b,
      roughness: 0.22,
      metalness: 0.9,
    });
    const darkMetal = new THREE.MeshStandardMaterial({
      color: 0x0b1618,
      roughness: 0.4,
      metalness: 0.65,
    });
    const aquaAccent = new THREE.MeshStandardMaterial({
      color: 0x2cd9d0,
      emissive: 0x0e615e,
      roughness: 0.25,
      metalness: 0.7,
    });

    // Rig articulado do atleta 3D
    const athlete = new THREE.Group();
    scene.add(athlete);

    const pelvis = new THREE.Group();
    athlete.add(pelvis);

    pelvis.add(new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.2), legMat));

    const torso = new THREE.Group();
    torso.position.y = 0.08;
    pelvis.add(torso);

    const abdomen = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.135, 0.24, 12), bodyBaseMat);
    abdomen.position.y = 0.14;
    torso.add(abdomen);

    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.28, 0.22), chestMat);
    chest.position.y = 0.37;
    torso.add(chest);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.1, 10), bodyBaseMat);
    neck.position.y = 0.54;
    torso.add(neck);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 16), bodyBaseMat);
    head.position.y = 0.68;
    torso.add(head);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.06), aquaAccent);
    visor.position.set(0, 0.69, 0.095);
    torso.add(visor);

    const buildArm = (side) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.255, 0.45, 0);
      torso.add(shoulder);

      shoulder.add(new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 12), shoulderMat));
      shoulder.add(createCapsuleLimb(0.052, 0.044, 0.3, shoulderMat));

      const elbow = new THREE.Group();
      elbow.position.y = -0.3;
      shoulder.add(elbow);

      elbow.add(new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), jointMat));
      elbow.add(createCapsuleLimb(0.044, 0.036, 0.28, bodyBaseMat));

      const hand = new THREE.Group();
      hand.position.y = -0.28;
      elbow.add(hand);

      hand.add(new THREE.Mesh(new THREE.SphereGeometry(0.044, 10, 10), jointMat));

      return { shoulder, elbow, hand };
    };

    const leftArm = buildArm(-1);
    const rightArm = buildArm(1);

    const THIGH_LEN = 0.43;
    const SHIN_LEN = 0.43;

    const buildLeg = (side) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.125, -0.04, 0);
      pelvis.add(hip);

      hip.add(createCapsuleLimb(0.078, 0.062, THIGH_LEN, legMat));

      const knee = new THREE.Group();
      knee.position.y = -THIGH_LEN;
      hip.add(knee);

      knee.add(new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 10), jointMat));
      knee.add(createCapsuleLimb(0.058, 0.044, SHIN_LEN, bodyBaseMat));

      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.23), darkMetal);
      foot.position.set(0, -SHIN_LEN - 0.02, 0.05);
      knee.add(foot);

      return { hip, knee };
    };

    const leftLeg = buildLeg(-1);
    const rightLeg = buildLeg(1);

    // Equipamentos 3D
    const barbell = createBarbell(goldMetal, darkMetal, aquaAccent);
    scene.add(barbell);

    const bench = createBench(darkMetal, goldMetal);
    scene.add(bench);

    const leftDumbbell = createDumbbell(goldMetal, darkMetal, aquaAccent);
    const rightDumbbell = createDumbbell(goldMetal, darkMetal, aquaAccent);
    leftArm.hand.add(leftDumbbell);
    rightArm.hand.add(rightDumbbell);

    // Controle de órbita 360° (mouse & touch sem travar scroll vertical no celular)
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetAzimuth = 0.65;
    let targetPolar = 1.18;
    let azimuth = 0.65;
    let polar = 1.18;
    let orbitRadius = isCompactScreen ? 4.45 : 3.75;

    const onPointerDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      if (e.pointerType === 'mouse') {
        renderer.domElement.setPointerCapture(e.pointerId);
      }
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetAzimuth -= dx * 0.0085;
      if (e.pointerType === 'mouse') {
        targetPolar = Math.max(0.65, Math.min(1.48, targetPolar - dy * 0.006));
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 340;
      isCompactScreen = w < 540;
      orbitRadius = isCompactScreen ? 4.45 : 3.75;
      camera.fov = isCompactScreen ? 42 : 38;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCompactScreen ? 1.25 : 1.5));
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Pausa automática quando fora da tela ou aba oculta (ECONOMIA MASSIVA DE GPU!)
    let isInView = false;
    let rafId = 0;
    let phase = 0;
    let lastTime = performance.now();

    const resetGlow = (mat) => {
      mat.emissive.setHex(0x000000);
      mat.emissiveIntensity = 0;
    };

    const applyGlow = (mat, hex, strength) => {
      mat.emissive.setHex(hex);
      mat.emissiveIntensity = 0.22 + strength * 0.52;
    };

    const renderFrame = (now) => {
      if (!isInView || document.hidden) {
        rafId = 0;
        return;
      }

      rafId = window.requestAnimationFrame(renderFrame);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const { activeId: mode, paused: isPaused, slowMo: isSlow } = stateRef.current;

      if (stateRef.current.resetOrbit) {
        targetAzimuth = 0.65;
        targetPolar = 1.18;
        stateRef.current.resetOrbit = false;
      }

      if (!isDragging && !isPaused) {
        targetAzimuth += dt * 0.14;
      }

      azimuth += (targetAzimuth - azimuth) * 0.09;
      polar += (targetPolar - polar) * 0.09;

      const lookY = mode === 'bench' ? 0.72 : 1.08;
      camera.position.x = orbitRadius * Math.sin(polar) * Math.sin(azimuth);
      camera.position.y = lookY + orbitRadius * Math.cos(polar);
      camera.position.z = orbitRadius * Math.sin(polar) * Math.cos(azimuth);
      camera.lookAt(0, lookY, 0);

      if (!isPaused) {
        phase += dt * (isSlow ? 1.05 : 2.35);
      }

      const rep = (1 - Math.cos(phase)) * 0.5;

      resetGlow(chestMat);
      resetGlow(shoulderMat);
      resetGlow(legMat);

      if (mode === 'squat') {
        bench.visible = false;
        barbell.visible = true;
        leftDumbbell.visible = false;
        rightDumbbell.visible = false;

        const kneeFlex = rep * 1.45;
        const thighAngle = -kneeFlex * 0.54;
        const shinAngle = kneeFlex;
        const hipHeight =
          0.05 + THIGH_LEN * Math.cos(thighAngle) + SHIN_LEN * Math.cos(thighAngle + shinAngle);

        pelvis.position.set(0, hipHeight, -rep * 0.14);
        pelvis.rotation.set(0, 0, 0);
        torso.rotation.set(rep * 0.34, 0, 0);

        leftLeg.hip.rotation.set(thighAngle, 0, -0.07);
        rightLeg.hip.rotation.set(thighAngle, 0, 0.07);
        leftLeg.knee.rotation.set(shinAngle, 0, 0);
        rightLeg.knee.rotation.set(shinAngle, 0, 0);

        leftArm.shoulder.rotation.set(0.35, 0, -1.15);
        rightArm.shoulder.rotation.set(0.35, 0, 1.15);
        leftArm.elbow.rotation.set(-0.2, 0, -1.55);
        rightArm.elbow.rotation.set(-0.2, 0, 1.55);

        const barY = hipHeight + 0.08 + Math.cos(torso.rotation.x) * 0.48;
        const barZ = pelvis.position.z + Math.sin(torso.rotation.x) * 0.48 - 0.11;
        barbell.position.set(0, barY, barZ);
        barbell.rotation.set(0, 0, 0);

        applyGlow(legMat, 0x1fc4bf, rep);
      } else if (mode === 'bench') {
        bench.visible = true;
        barbell.visible = true;
        leftDumbbell.visible = false;
        rightDumbbell.visible = false;

        pelvis.position.set(0, 0.56, 0.22);
        pelvis.rotation.set(-Math.PI / 2, 0, 0);
        torso.rotation.set(0, 0, 0);

        leftLeg.hip.rotation.set(-0.42, 0, -0.14);
        rightLeg.hip.rotation.set(-0.42, 0, 0.14);
        leftLeg.knee.rotation.set(1.52, 0, 0);
        rightLeg.knee.rotation.set(1.52, 0, 0);

        const press = 1 - rep;
        const shoulderLift = -1.52 + (1 - press) * 0.52;
        const elbowBend = -(1 - press) * 1.48;

        leftArm.shoulder.rotation.set(shoulderLift, 0, -0.35 - (1 - press) * 0.42);
        rightArm.shoulder.rotation.set(shoulderLift, 0, 0.35 + (1 - press) * 0.42);
        leftArm.elbow.rotation.set(elbowBend, 0, 0);
        rightArm.elbow.rotation.set(elbowBend, 0, 0);

        barbell.position.set(0, 0.78 + press * 0.42, -0.2);
        barbell.rotation.set(0, 0, 0);

        applyGlow(chestMat, 0xf3c623, 1 - press);
      } else {
        bench.visible = false;
        barbell.visible = false;
        leftDumbbell.visible = true;
        rightDumbbell.visible = true;

        const standHeight = 0.05 + THIGH_LEN + SHIN_LEN;
        pelvis.position.set(0, standHeight, 0);
        pelvis.rotation.set(0, 0, 0);
        torso.rotation.set(-0.04 * rep, 0, 0);

        leftLeg.hip.rotation.set(0, 0, -0.06);
        rightLeg.hip.rotation.set(0, 0, 0.06);
        leftLeg.knee.rotation.set(0.06, 0, 0);
        rightLeg.knee.rotation.set(0.06, 0, 0);

        const abducao = 1.38 + rep * 1.45;
        const cotovelo = 1.65 - rep * 1.48;

        leftArm.shoulder.rotation.set(-0.18, 0, -abducao);
        rightArm.shoulder.rotation.set(-0.18, 0, abducao);
        leftArm.elbow.rotation.set(0, 0, -cotovelo);
        rightArm.elbow.rotation.set(0, 0, cotovelo);

        leftDumbbell.rotation.set(0, 0, Math.PI / 2);
        rightDumbbell.rotation.set(0, 0, Math.PI / 2);

        applyGlow(shoulderMat, 0x2cd9d0, rep);
      }

      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (!rafId && isInView && !document.hidden) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isInView = Boolean(entries[0]?.isIntersecting);
        if (isInView) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: '100px 0px' }
    );
    observer.observe(container);

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const currentExercise = EXERCISES.find((item) => item.id === activeId) ?? EXERCISES[0];

  return (
    <section id="treino-3d" className="section section--alt">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">Experiência Interativa 3D</span>
          <h2 className="section-title">
            EXECUÇÃO EM <span className="gold">3D REAL</span>
          </h2>
          <p className="section-subtitle">
            Escolha o exercício e arraste a cena para girar em 360°. Veja a postura e os grupos
            musculares ativados.
          </p>
        </div>

        <div className="exercise3d-tabs" role="tablist" aria-label="Escolher exercício 3D">
          {EXERCISES.map((ex) => (
            <button
              key={ex.id}
              id={`exercise-tab-${ex.id}`}
              type="button"
              role="tab"
              aria-selected={ex.id === activeId}
              aria-controls="exercise3d-tabpanel"
              className={`exercise3d-tab ${ex.id === activeId ? 'exercise3d-tab--active' : ''}`}
              onClick={() => setActiveId(ex.id)}
            >
              {ex.label}
            </button>
          ))}
        </div>

        <div
          id="exercise3d-tabpanel"
          role="tabpanel"
          aria-labelledby={`exercise-tab-${currentExercise.id}`}
          className="exercise3d-shell"
        >
          <div className="exercise3d-stage">
            <div
              ref={mountRef}
              className="exercise3d-canvas"
              aria-label={`Simulação 3D de ${currentExercise.label}`}
            />
            <span className="exercise3d-hint">Arraste para girar 360°</span>

            <div className="exercise3d-controls">
              <button
                type="button"
                className="exercise3d-ctrl"
                onClick={() => setPaused((prev) => !prev)}
              >
                {paused ? 'Continuar' : 'Pausar'}
              </button>
              <button
                type="button"
                className={`exercise3d-ctrl ${slowMo ? 'exercise3d-ctrl--active' : ''}`}
                onClick={() => setSlowMo((prev) => !prev)}
              >
                {slowMo ? 'Velocidade 0.5x' : 'Velocidade 1x'}
              </button>
              <button
                type="button"
                className="exercise3d-ctrl"
                onClick={() => {
                  stateRef.current.resetOrbit = true;
                }}
              >
                Centralizar
              </button>
            </div>
          </div>

          <aside className="exercise3d-info">
            <span className="exercise3d-badge">{currentExercise.equipment}</span>
            <h3>{currentExercise.label}</h3>

            <div className="exercise3d-block">
              <span>Músculos em foco</span>
              <strong>{currentExercise.muscles}</strong>
            </div>

            <div className="exercise3d-block">
              <span>Dica da equipe Maciel Fit</span>
              <p>{currentExercise.tip}</p>
            </div>

            <a href="#contato" className="btn btn--gold btn--full">
              Treinar com acompanhamento
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}

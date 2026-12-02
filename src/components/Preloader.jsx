import { useCallback, useEffect, useRef, useState } from 'react';

export default function Preloader({ onReveal }) {
  const [status, setStatus] = useState('visible'); // 'visible' | 'tossed' | 'unmounted'
  const [grabbing, setGrabbing] = useState(false);
  const startYRef = useRef(0);
  const draggingRef = useRef(false);
  const dismissedRef = useRef(false);

  const playWhoosh = useCallback(() => {
    try {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      const ctx = new AudioCtor();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(750, ctx.currentTime + 0.35);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.008, ctx.currentTime + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
      window.setTimeout(() => {
        ctx.close().catch(() => {});
      }, 500);
    } catch {
      // Autoplay audio fallback
    }
  }, []);

  const dismiss = useCallback(
    (withSound) => {
      if (dismissedRef.current) return;
      dismissedRef.current = true;
      draggingRef.current = false;
      setGrabbing(false);
      if (withSound) {
        playWhoosh();
      }
      setStatus('tossed');
      document.body.style.overflow = '';
      if (onReveal) {
        onReveal();
      }
      window.setTimeout(() => {
        setStatus('unmounted');
      }, 820);
    },
    [onReveal, playWhoosh]
  );

  useEffect(() => {
    if (status !== 'visible') return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onWheel = (e) => {
      if (e.deltaY > 15) {
        dismiss(true);
      }
    };

    const onKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
        dismiss(e.key !== 'Escape');
      }
    };

    const onPointerMove = (e) => {
      if (!draggingRef.current) return;
      const delta = startYRef.current - e.clientY;
      if (delta > 28) {
        dismiss(true);
      }
    };

    const onTouchStart = (e) => {
      if (dismissedRef.current || e.touches.length === 0) return;
      draggingRef.current = true;
      startYRef.current = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (!draggingRef.current || e.touches.length === 0) return;
      const delta = startYRef.current - e.touches[0].clientY;
      if (delta > 28) {
        dismiss(true);
      }
    };

    const onPointerUp = () => {
      draggingRef.current = false;
      setGrabbing(false);
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onPointerUp, { passive: true });

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onPointerUp);
    };
  }, [dismiss, status]);

  if (status === 'unmounted') {
    return null;
  }

  return (
    <aside
      id="intro-screen"
      className={`${status === 'tossed' ? 'tossed-away' : ''} ${grabbing ? 'grabbing' : ''}`.trim()}
      aria-label="Tela de Apresentação Studio Maciel"
      onPointerDown={(e) => {
        if (dismissedRef.current) return;
        draggingRef.current = true;
        startYRef.current = e.clientY;
        setGrabbing(true);
      }}
    >
      <button
        type="button"
        className="skip-intro-btn"
        aria-label="Pular Introdução"
        onClick={(e) => {
          e.stopPropagation();
          dismiss(false);
        }}
      >
        Pular Intro ✕
      </button>

      <div className="intro-content-wrapper">
        <div className="intro-brand-row">
          <span className="intro-word-static">STUDIO</span>

          <div
            className="intro-central-symbol-isolated pulsing-dumbbell-neon"
            aria-label="Símbolo Haltere Studio Maciel"
          >
            <div className="intro-dumbbell-ring" />
            <div className="intro-dumbbell-icon">
              <div className="dumbbell-bar bar-1" />
              <div className="dumbbell-bar bar-2" />
              <div className="dumbbell-bar bar-center" />
              <div className="dumbbell-bar bar-center" />
              <div className="dumbbell-bar bar-2" />
              <div className="dumbbell-bar bar-1" />
            </div>
          </div>

          <span className="intro-word-static">MACIEL</span>
        </div>

        <p className="intro-location-static">TOLEDO - MG</p>

        <div className="intro-interaction-box">
          <button
            type="button"
            className="pull-handle-btn"
            aria-label="Entrar no site Studio Maciel"
            onClick={(e) => {
              e.stopPropagation();
              dismiss(true);
            }}
          >
            <span>ENTRAR NO STUDIO</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <div className="intro-scroll-hint">
            <span>↓ Role para baixo ou arraste para lançar a tela</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

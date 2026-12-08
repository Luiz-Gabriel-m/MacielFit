import { useCallback, useEffect, useRef, useState } from 'react';

export default function Preloader({ onReveal }) {
  const [status, setStatus] = useState('visible');
  const startYRef = useRef(0);
  const draggingRef = useRef(false);
  const dismissedRef = useRef(false);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    draggingRef.current = false;
    setStatus('tossed');
    document.body.style.overflow = '';
    if (onReveal) {
      onReveal();
    }
    window.setTimeout(() => {
      setStatus('unmounted');
    }, 820);
  }, [onReveal]);

  useEffect(() => {
    if (status !== 'visible') return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const autoTimer = window.setTimeout(() => {
      dismiss();
    }, 1350);

    const onWheel = (e) => {
      if (e.deltaY > 10) {
        dismiss();
      }
    };

    const onKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
        dismiss();
      }
    };

    const onTouchStart = (e) => {
      if (e.touches.length === 0) return;
      draggingRef.current = true;
      startYRef.current = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (!draggingRef.current || e.touches.length === 0) return;
      if (startYRef.current - e.touches[0].clientY > 24) {
        dismiss();
      }
    };

    const onTouchEnd = () => {
      draggingRef.current = false;
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      window.clearTimeout(autoTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [dismiss, status]);

  if (status === 'unmounted') {
    return null;
  }

  return (
    <aside
      id="intro-screen"
      className={status === 'tossed' ? 'tossed-away' : ''}
      aria-label="Studio Maciel — Toledo - MG"
      onClick={dismiss}
    >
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
      </div>
    </aside>
  );
}

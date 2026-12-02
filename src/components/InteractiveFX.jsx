import { useEffect, useRef, useState } from 'react';
import {
  playCardHover,
  playClickSnap,
  playHoverTick,
  setUiAudioMuted,
  unlockUiAudio,
} from '../utils/uiSounds.js';

const ACTION_SELECTOR = 'a, button, [role="tab"], input, select, summary';
const CARD_SELECTOR = '.plan-card, .space-showcase, .runners-photo-frame, .info-card, .exercise3d-stage';

export default function InteractiveFX() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    setUiAudioMuted(!soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let rafId = 0;
    let lastHoveredEl = null;

    const animateCursor = () => {
      rafId = 0;
      const ring = ringRef.current;
      if (!ring) return;

      const dx = targetX - ringX;
      const dy = targetY - ringY;
      ringX += dx * 0.18;
      ringY += dy * 0.18;

      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;

      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        rafId = window.requestAnimationFrame(animateCursor);
      }
    };

    const onPointerMove = (e) => {
      if (!isFinePointer || prefersReduced) return;

      targetX = e.clientX;
      targetY = e.clientY;

      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) return;

      if (!visible) {
        visible = true;
        ringX = targetX;
        ringY = targetY;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }

      dot.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0)`;

      if (!rafId) {
        rafId = window.requestAnimationFrame(animateCursor);
      }
    };

    const onPointerLeaveWindow = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      const actionEl = target.closest(ACTION_SELECTOR);
      const cardEl = actionEl ? null : target.closest(CARD_SELECTOR);
      const matched = actionEl || cardEl;

      if (ringRef.current) {
        ringRef.current.dataset.state = actionEl ? 'action' : cardEl ? 'card' : 'idle';
      }
      if (dotRef.current) {
        dotRef.current.dataset.state = actionEl ? 'action' : 'idle';
      }

      if (matched && matched !== lastHoveredEl) {
        lastHoveredEl = matched;
        if (actionEl) {
          playHoverTick();
        } else {
          playCardHover();
        }
      } else if (!matched) {
        lastHoveredEl = null;
      }
    };

    const onPointerDown = (e) => {
      unlockUiAudio();

      if (ringRef.current) {
        ringRef.current.dataset.pressed = 'true';
      }

      const target = e.target;
      if (target instanceof Element && target.closest(ACTION_SELECTOR)) {
        playClickSnap();
      }
    };

    const onPointerUp = () => {
      if (ringRef.current) {
        ringRef.current.dataset.pressed = 'false';
      }
    };

    const onFirstKey = () => {
      unlockUiAudio();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeaveWindow);
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('keydown', onFirstKey, { passive: true, once: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeaveWindow);
      document.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onFirstKey);
    };
  }, []);

  const handleToggleSound = () => {
    unlockUiAudio();
    setSoundEnabled((prev) => {
      const next = !prev;
      setUiAudioMuted(!next);
      if (next) {
        playClickSnap();
      }
      return next;
    });
  };

  return (
    <>
      <div ref={ringRef} className="cursor-fx__ring" data-state="idle" aria-hidden="true" />
      <div ref={dotRef} className="cursor-fx__dot" data-state="idle" aria-hidden="true" />

      <button
        type="button"
        className={`fx-sound-toggle ${soundEnabled ? 'fx-sound-toggle--on' : ''}`}
        onClick={handleToggleSound}
        aria-label={soundEnabled ? 'Silenciar sons de interação' : 'Ativar sons de interação'}
        title={soundEnabled ? 'Sons de interação ativados' : 'Sons de interação silenciados'}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          {soundEnabled ? (
            <>
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 5a10 10 0 0 1 0 14" />
            </>
          ) : (
            <path d="M22 9l-6 6M16 9l6 6" />
          )}
        </svg>
        <span>{soundEnabled ? 'Som UI' : 'Mudo'}</span>
      </button>
    </>
  );
}

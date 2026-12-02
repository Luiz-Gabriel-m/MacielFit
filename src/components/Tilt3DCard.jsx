import { useEffect, useRef } from 'react';

export default function Tilt3DCard({
  as = 'div',
  className = '',
  intensity = 7,
  children,
  ...rest
}) {
  const Tag = as;
  const cardRef = useRef(null);
  const rafRef = useRef(0);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseMove = (event) => {
    if (event.pointerType === 'touch' || window.matchMedia('(hover: none)').matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    pointerRef.current.x = (event.clientX - rect.left) / rect.width;
    pointerRef.current.y = (event.clientY - rect.top) / rect.height;

    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const node = cardRef.current;
      if (!node) return;
      const { x, y } = pointerRef.current;
      const rotateY = (x - 0.5) * intensity * 2;
      const rotateX = (0.5 - y) * intensity * 2;
      node.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      node.dataset.tilting = 'true';
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
    el.dataset.tilting = 'false';
  };

  return (
    <Tag
      ref={cardRef}
      className={`tilt-3d ${className}`.trim()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      {children}
    </Tag>
  );
}

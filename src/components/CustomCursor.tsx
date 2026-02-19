import { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia('(pointer: coarse)').matches);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };

    const checkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setHovering(!!target.closest('a, button, [role="button"], .btn-premium'));
    };

    if (!isMobile) {
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseover', checkHover);
      document.addEventListener('mouseleave', () => setVisible(false));
    }

    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', checkHover);
      document.removeEventListener('mouseleave', () => setVisible(false));
      window.removeEventListener('resize', checkMobile);
    };
  }, [isMobile]);

  if (isMobile || !visible) return null;

  return (
    <>
      <div
        className="pointer-events-none fixed z-[9999] rounded-full transition-[width,height,opacity] duration-300 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          width: hovering ? 48 : 20,
          height: hovering ? 48 : 20,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, var(--gradient-purple-start), transparent)',
          opacity: 0.7,
          filter: 'blur(1px)',
          boxShadow: hovering
            ? '0 0 30px 8px var(--gradient-purple-start)'
            : '0 0 12px 2px var(--gradient-purple-start)',
        }}
      />
      <div
        className="pointer-events-none fixed z-[9998] rounded-full transition-all duration-700 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          width: 40,
          height: 40,
          transform: 'translate(-50%, -50%)',
          border: '1px solid var(--gradient-purple-start)',
          opacity: hovering ? 0.5 : 0.2,
        }}
      />
    </>
  );
};

export default CustomCursor;

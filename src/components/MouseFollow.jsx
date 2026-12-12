
import { useEffect, useRef } from "react";

export default function MouseFollow() {
  const trailRefs = useRef([]);

  useEffect(() => {
    const positions = Array.from({ length: 5 }, () => ({
      x: -100,
      y: -100,
    }));

    let animationFrame;

    const handleMouseMove = (event) => {
      positions[0].x = event.clientX;
      positions[0].y = event.clientY;
    };

    const animate = () => {
      positions.forEach((position, index) => {
        if (index > 0) {
          const previous = positions[index - 1];
          position.x += (previous.x - position.x) * 0.35;
          position.y += (previous.y - position.y) * 0.35;
        }

        const element = trailRefs.current[index];

        if (element) {
          element.style.left = `${position.x}px`;
          element.style.top = `${position.y}px`;
        }
      });

      animationFrame = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  const sizes = [18, 14, 10, 7, 4];

  return (
    <>
      {sizes.map((size, index) => (
        <div
          key={index}
          ref={(element) => {
            trailRefs.current[index] = element;
          }}
          aria-hidden="true"
          className="pointer-events-none fixed z-[9999] hidden -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[2px] border border-blue-400 bg-blue-500/30 shadow-[0_0_14px_rgba(59,130,246,0.8)] md:block"
          style={{
            width: size,
            height: size,
            opacity: 1 - index * 0.15,
          }}
        />
      ))}
    </>
  );
}

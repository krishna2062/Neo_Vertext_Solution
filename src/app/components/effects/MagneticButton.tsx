import React, { useEffect, useRef } from "react";

type MagneticButtonProps = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
};

export function MagneticButton({ children, className, onClick, disabled, ...rest }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (disabled) return;
      const rect = el.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const x = (px / rect.width - 0.5) * 2;
      const y = (py / rect.height - 0.5) * 2;

      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${x * 4}px, ${y * 4}px, 0)`;
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(raf);
      el.style.transform = "translate3d(0,0,0)";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [disabled]);

  return (
    <button
      ref={ref}
      className={className}
      onClick={onClick}
      disabled={disabled}
      {...rest}
      style={{ touchAction: "manipulation", transform: "translate3d(0,0,0)", willChange: "transform" }}
    >
      {children}
    </button>
  );
}


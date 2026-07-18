import React, { useMemo, useRef } from "react";

export function Ripple({ className }: { className?: string }) {
  // Intentionally empty component: Ripple effect is implemented by attaching a click handler to buttons.
  // Kept as a placeholder if we need to share logic later.
  const _ = useMemo(() => className, [className]);
  const __ = useRef<HTMLDivElement | null>(null);
  return <div ref={__} style={{ display: "none" }} />;
}


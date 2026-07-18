import React from "react";

export function PageLoader({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        pointerEvents: active ? "auto" : "none",
        opacity: active ? 1 : 0,
        transition: "opacity 180ms ease",
        background: "rgba(3,3,16,.62)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%,-50%)",
          width: 64,
          height: 64,
          borderRadius: 20,
          background: "rgba(255,255,255,.04)",
          border: "1px solid rgba(255,255,255,.08)",
          boxShadow: "0 20px 60px rgba(124,58,237,.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 16,
            border: "1px solid rgba(255,255,255,.12)",
            borderTopColor: "rgba(124,58,237,.95)",
            animation: "nv-spin 900ms linear infinite",
          }}
        />
        <style>{"@keyframes nv-spin{to{transform:rotate(360deg)}}"}</style>
      </div>
    </div>
  );
}


"use client";

/*
 * Bounded canvas for the hero logo cube. The wrapper handles pointer drag
 * (mouse, pen, touch with vertical page scroll still working); the canvas
 * itself is a transparent R3F scene with neutral studio light. If the GPU
 * rejects shaders, a still of the logo is shown in the same host instead.
 */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import IsometricCube, { type CubeControl } from "./IsometricCube";

const PROBE_VERT = "attribute vec3 position; void main(){ gl_Position = vec4(position, 1.0); }";

export default function CubeCanvas({ label }: { label: string }) {
  const reduced = !!useReducedMotion();
  const control = useRef<CubeControl>({ yaw: -0.32, pitch: -0.12 });
  const drag = useRef({ id: -1, x: 0, y: 0 });
  const wrapRef = useRef<HTMLDivElement>(null);
  const [offsetX, setOffsetX] = useState(0);
  const [failed, setFailed] = useState(false);
  const [host, setHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      if (r.height <= 0) return;
      const desktop = window.matchMedia("(min-width: 920px)").matches;
      // shift the cube centre to ~71.5% of the stage width on desktop
      setOffsetX(desktop ? (0.215 * r.width * 4.542) / r.height : 0);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current.id !== e.pointerId) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    drag.current.x = e.clientX;
    drag.current.y = e.clientY;
    control.current.yaw += dx * 0.008;
    control.current.pitch = Math.max(-0.7, Math.min(0.7, control.current.pitch + dy * 0.006));
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current.id !== e.pointerId) return;
    drag.current.id = -1;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 0.12;
    if (e.key === "ArrowLeft") {
      control.current.yaw -= step;
      e.preventDefault();
    } else if (e.key === "ArrowRight") {
      control.current.yaw += step;
      e.preventDefault();
    } else if (e.key === "ArrowUp") {
      control.current.pitch = Math.max(-0.7, control.current.pitch - step);
      e.preventDefault();
    } else if (e.key === "ArrowDown") {
      control.current.pitch = Math.min(0.7, control.current.pitch + step);
      e.preventDefault();
    }
  };

  return (
    <div
      ref={wrapRef}
      className="cube-canvas"
      role="img"
      aria-label={label}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={onKeyDown}
    >
      <Canvas
        flat
        camera={{ position: [0, 0, 7.2], fov: 35 }}
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true }}
        style={{ width: "100%", height: "100%", background: "transparent", pointerEvents: "none" }}
        onCreated={({ gl }) => {
          setHost(gl.domElement.parentElement);
          try {
            const ctx = gl.getContext();
            const sh = ctx.createShader(ctx.VERTEX_SHADER);
            if (!sh) {
              setFailed(true);
              return;
            }
            ctx.shaderSource(sh, PROBE_VERT);
            ctx.compileShader(sh);
            const ok = ctx.getShaderParameter(sh, ctx.COMPILE_STATUS);
            ctx.deleteShader(sh);
            if (!ok) setFailed(true);
          } catch {
            setFailed(true);
          }
        }}
      >
        <ambientLight intensity={1.15} />
        <directionalLight position={[4, 6, 8]} intensity={1.75} />
        <directionalLight position={[-5, 2, 4]} intensity={0.6} />
        <directionalLight position={[0, -5, -3]} intensity={0.35} />
        <IsometricCube control={control} reduced={reduced} offsetX={offsetX} />
      </Canvas>
      {failed &&
        host &&
        createPortal(
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/logo.svg" alt="" className="cube-still" aria-hidden="true" />,
          host
        )}
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const isHoveringRef = useRef(false);

  const mouse = useRef({
    x: -200,
    y: -200,
  });

  const pos = useRef({
    x: -200,
    y: -200,
  });

  const raf = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d", {
      alpha: true,
    });

    if (!ctx) return;

    // Hide the default cursor only on devices
    // that support a precise mouse pointer.
    const styleTag = document.createElement("style");

    styleTag.innerHTML = `
      @media (hover: hover) and (pointer: fine) {
        html,
        body,
        * {
          cursor: none !important;
        }
      }
    `;

    document.head.appendChild(styleTag);

    type Point = {
      x: number;
      y: number;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.imageSmoothingEnabled = true;
    };

    resize();

    window.addEventListener("resize", resize);

    const roundedPolygonPath = (
      context: CanvasRenderingContext2D,
      points: Point[],
      radii: number[]
    ) => {
      const length = points.length;

      if (!length) return;

      context.beginPath();

      const first = points[0];
      const last = points[length - 1];

      context.moveTo(
        (first.x + last.x) / 2,
        (first.y + last.y) / 2
      );

      for (let i = 0; i < length; i++) {
        const current = points[i];
        const next = points[(i + 1) % length];

        context.arcTo(
          current.x,
          current.y,
          next.x,
          next.y,
          radii[i]
        );
      }

      context.closePath();
    };

    const drawCursor = (
      context: CanvasRenderingContext2D,
      size: number
    ) => {
      const points: Point[] = [
        { x: 0, y: -size },
        { x: size * 0.88, y: size * 0.76 },
        { x: size * 0.16, y: size * 0.46 },
        { x: 0, y: size * 0.48 },
        { x: -size * 0.16, y: size * 0.46 },
        { x: -size * 0.88, y: size * 0.76 },
      ];

      const radii = [
        size * 0.22,
        size * 0.24,
        size * 0.08,
        size * 0.1,
        size * 0.08,
        size * 0.24,
      ];

      roundedPolygonPath(context, points, radii);

      context.fillStyle = "#0f172a";
      context.fill();

      context.strokeStyle = "rgba(255, 255, 255, 0.45)";
      context.lineWidth = 0.8;
      context.stroke();
    };

    const draw = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      ctx.clearRect(0, 0, width, height);

      // Smooth cursor movement
      pos.current.x +=
        (mouse.current.x - pos.current.x) * 0.22;

      pos.current.y +=
        (mouse.current.y - pos.current.y) * 0.22;

      const size = isHoveringRef.current ? 16 : 14;

      ctx.save();

      ctx.translate(
        Math.round(pos.current.x),
        Math.round(pos.current.y)
      );

      ctx.rotate(-Math.PI / 6);

      drawCursor(ctx, size);

      ctx.restore();

      raf.current = requestAnimationFrame(draw);
    };

    const onMouseMove = (event: MouseEvent) => {
      mouse.current.x = event.clientX;
      mouse.current.y = event.clientY;

      const target = event.target;

      if (!(target instanceof Element)) {
        isHoveringRef.current = false;
        return;
      }

      isHoveringRef.current = Boolean(
        target.closest(
          "a, button, [role='button'], input, textarea, select, label"
        )
      );
    };

    const onMouseLeave = () => {
      mouse.current.x = -200;
      mouse.current.y = -200;
      isHoveringRef.current = false;
    };

    window.addEventListener("mousemove", onMouseMove);
    document.documentElement.addEventListener(
      "mouseleave",
      onMouseLeave
    );

    draw();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);

      document.documentElement.removeEventListener(
        "mouseleave",
        onMouseLeave
      );

      cancelAnimationFrame(raf.current);

      if (styleTag.parentNode) {
        styleTag.parentNode.removeChild(styleTag);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block"
    />
  );
}
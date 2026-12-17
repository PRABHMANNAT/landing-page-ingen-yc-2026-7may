"use client";
import { useEffect, useRef, useState } from "react";
import "./earth.css";
import type { createEarth } from "./earth";
export default function RotatingEarth({
  tone,
  interactive = false,
  waypoint,
}: {
  tone: "dark" | "light";
  interactive?: boolean;
  waypoint?: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof createEarth>>(undefined);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const start = useRef<number | null>(null);
  const position = useRef(0);
  const student = tone === "light";
  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    change();
    media.addEventListener("change", change);
    const request = new AbortController();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        Promise.all([
          import("./earth"),
          fetch("/editorial/globe-land.json", { signal: request.signal }).then(
            (r) => r.json(),
          ),
        ])
          .then(([{ createEarth }, coords]) => {
            if (request.signal.aborted) return;
            scene.current = createEarth(element, coords, student);
            scene.current?.draw();
            setReady(!!scene.current);
          })
          .catch(() => {
            /* Keep the original globe image if canvas or the map is unavailable. */
          });
      },
      { rootMargin: "340px" },
    );
    observer.observe(element);
    return () => {
      request.abort();
      observer.disconnect();
      media.removeEventListener("change", change);
      scene.current = undefined;
    };
  }, [student]);
  useEffect(() => {
    const el = canvas.current;

    if (!el || !ready) return;
    // A user-selected chapter takes precedence over automatic rotation.
    if (waypoint !== undefined) {
      const globe = scene.current;
      if (!globe) return;
      const from = position.current;
      const target = 0.5 + waypoint;
      if (reduced) {
        position.current = target;
        globe.seek(target);
        return;
      }
      let frame = 0;
      const begin = performance.now();
      const rotate = (time: number) => {
        const t = Math.min(1, Math.max(0, (time - begin) / 900));
        const ease = 1 - Math.pow(1 - t, 4);
        position.current = from + (target - from) * ease;
        globe.seek(position.current, t);
        if (t < 1) frame = requestAnimationFrame(rotate);
      };
      frame = requestAnimationFrame(rotate);
      return () => cancelAnimationFrame(frame);
    }
    if (reduced) return;
    // On landing pages the motion follows the reader and stops when scrolling stops.
    if (interactive) {
      let pending = 0;
      const move = () => {
        pending = 0;
        const { top, height } = el.getBoundingClientRect();
        if (top > innerHeight || top + height < 0) return;
        scene.current?.seek((innerHeight - top) / (innerHeight + height));
      };
      const schedule = () => {
        if (!pending) pending = requestAnimationFrame(move);
      };
      move();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      return () => {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        cancelAnimationFrame(pending);
      };
    }
    let frame = 0;
    const tick = (now: number) => {
      scene.current?.tick(now);
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [interactive, reduced, ready, waypoint]);
  const release = () => {
    start.current = null;
  };
  return (
    <div className={"earth " + (interactive ? "rotatable" : "")}>
      <img
        src={
          "/editorial/globe-" + (student ? "student" : "recruiter") + ".webp"
        }
        width="620"
        height="620"
        loading="lazy"
        alt=""
        className={ready ? "invisible" : ""}
      />
      <canvas
        width="820"
        height="820"
        ref={canvas}
        className={ready ? "" : "invisible"}
        aria-hidden="true"
        onPointerDown={(e) => {
          if (!interactive) return;
          start.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (start.current === null) return;
          scene.current?.turn(
            ((start.current - e.clientX) * 4) / e.currentTarget.clientWidth,
          );
          start.current = e.clientX;
        }}
        onLostPointerCapture={release}
        onPointerUp={release}
        onPointerCancel={release}
      />
    </div>
  );
}

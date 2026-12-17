"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { createEarth } from "./earth";
export default function RotatingEarth({
  tone,
  interactive = false,
}: {
  tone: "dark" | "light";
  interactive?: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof createEarth>>(undefined);
  const [ready, setReady] = useState(false);
  const [paused, pause] = useState(false);
  const [reduced, setReduced] = useState(false);
  const start = useRef<number | null>(null);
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
    if (!el || !ready || reduced || paused) return;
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
  }, [paused, reduced, ready]);
  const release = () => {
    start.current = null;
    scene.current?.hold(false);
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
          scene.current?.hold(true);
        }}
        onPointerMove={(e) => {
          if (start.current === null) return;
          scene.current?.turn(
            ((start.current - e.clientX) * 4) / e.currentTarget.clientWidth,
            paused || reduced,
          );
          start.current = e.clientX;
        }}
        onLostPointerCapture={release}
        onPointerUp={release}
        onPointerCancel={release}
      />
      {interactive && ready && !reduced && (
        <button
          type="button"
          aria-label={paused ? "Play globe" : "Pause globe"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </div>
  );
}

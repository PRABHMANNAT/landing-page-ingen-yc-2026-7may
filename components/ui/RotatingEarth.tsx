"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import "./earth.css";
import type { createEarth } from "./earth";
export default function RotatingEarth({
  tone,
  interactive = false,
  autoRotate = false,
}: {
  tone: "dark" | "light";
  interactive?: boolean;
  autoRotate?: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof createEarth>>(undefined);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);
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

    if (!el || !ready) return;
    if (reduced || paused) return;
    // On landing pages the motion follows the reader and stops when scrolling stops.
    if (interactive && !autoRotate) {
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
      if (start.current === null) scene.current?.tick(now);
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) {
        scene.current?.resume();
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [interactive, reduced, ready, autoRotate, paused]);
  const release = () => {
    start.current = null;
    scene.current?.resume();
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
          if (!interactive || !e.isPrimary || e.button !== 0) return;
          start.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!e.isPrimary || start.current === null) return;
          scene.current?.turn(
            ((start.current - e.clientX) * 4) / e.currentTarget.clientWidth,
          );
          start.current = e.clientX;
        }}
        onLostPointerCapture={release}
      />
      {autoRotate && ready && !reduced && (
        <button
          className="earth-motion"
          type="button"
          aria-label={paused ? "Play globe animation" : "Pause globe animation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? (
            <Play size={16} aria-hidden />
          ) : (
            <Pause size={16} aria-hidden />
          )}
        </button>
      )}
    </div>
  );
}

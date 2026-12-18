"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import "./interview.css";

// Silent backgrounds from https://www.alex.com/ (Recruiter_03 and Candidate_02).
const scenes = [{ video: "recruiter" }, { video: "candidate" }];
export default function InterviewHero() {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLVideoElement>(null);
  const section = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(section.current!);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);
  useEffect(() => {
    const video = player.current!;
    if (playing && visible)
      video.play().catch((error) => {
        if (error.name !== "AbortError" && player.current === video)
          setPlaying(false);
      });
    else video.pause();
  }, [playing, visible, scene]);
  const current = scenes[scene];
  return (
    <section
      ref={section}
      className="interview-hero workspace-hero"
      aria-labelledby="features-title"
    >
      <video
        key={scene}
        ref={player}
        src={"/editorial/" + current.video + ".mp4"}
        poster={"/editorial/" + current.video + ".webp"}
        preload="none"
        muted
        playsInline
        aria-hidden
        onEnded={() => setScene((i) => (i + 1) % scenes.length)}
      />
      <div className="interview-copy">
        <h1 id="features-title">
          Interview everyone.
          <br />
          Hire the best.
        </h1>
        <p>
          Aristotle turns a job description into a search brief. Sherlock checks
          the work behind each application and helps you prepare questions for
          the interview.
        </p>
        <div>
          <a className="btn" href="/signup">
            Book a demo
          </a>
          <a href="/demo">
            See the live preview <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      <button
        className="film-access"
        aria-label={
          playing ? "Pause background video" : "Play background video"
        }
        onClick={() => setPlaying(!playing)}
      >
        {playing ? <Pause /> : <Play />}
      </button>
    </section>
  );
}

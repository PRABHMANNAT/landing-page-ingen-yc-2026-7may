"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import "./interview.css";

// Silent backgrounds from https://www.alex.com/ (Recruiter_03 and Candidate_02).
const scenes = [
  {
    video: "recruiter",
    speaker: "iNGEN Workspace",
    lines: [
      "The role calls for experience debugging a live product.",
      "Ask how the candidate tested the fix before shipping it.",
    ],
  },
  {
    video: "candidate",
    speaker: "iNGEN Workspace",
    lines: [
      "How do you get projects un-stuck?",
      "I start by finding the smallest example that reproduces the problem.",
    ],
  },
];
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
          Elevate your recruiters’ impact where it matters most: the human
          connection.
        </p>
        <div>
          <a className="btn" href="/book-demo">
            Book a demo
          </a>
          <a href="/demo">
            See the live preview <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      <div className="interview-dialogue" key={current.video}>
        <div>
          <strong>{current.speaker} · Example</strong>
          {current.lines[0]}
        </div>
        <div>{current.lines[1]}</div>
      </div>
      <button
        className="play-scene"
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

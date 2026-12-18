"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import "./student-film.css";

type Player = {
  getCurrentTime(): number;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  mute(): void;
  playVideo(): void;
  pauseVideo(): void;
  destroy(): void;
  getIframe(): HTMLIFrameElement;
};
type PlayerAPI = {
  Player: new (node: HTMLElement, options: Record<string, unknown>) => Player;
};
const clip = "skf5tVMvmlc";
// CISSA Codebrew, University of Melbourne. Loop the teamwork shot before the event titles.
const shot = { start: 45, end: 51 };
let apiPromise: Promise<PlayerAPI> | undefined;
function youtube() {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise<PlayerAPI>((resolve, reject) => {
    const yt = window as Window & {
      YT?: PlayerAPI;
      onYouTubeIframeAPIReady?: () => void;
    };
    if (yt.YT?.Player) return resolve(yt.YT);
    const previous = yt.onYouTubeIframeAPIReady;
    yt.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (yt.YT) resolve(yt.YT);
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = reject;
    document.head.append(script);
  });
  return apiPromise;
}

export default function StudentFilm() {
  const root = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [requested, setRequested] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [ready, setReady] = useState<Player | null>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setRequested(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) =>
      setOnScreen(entry.isIntersecting),
    );
    observer.observe(root.current!);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", sync);
    };
  }, []);
  const load = requested || !!ready;
  useEffect(() => {
    if (!load || failed) return;
    let alive = true;
    let player: Player | undefined;
    const fail = () => {
      if (alive) setFailed(true);
    };
    const timeout = setTimeout(fail, 14000);
    youtube()
      .then((api) => {
        if (!alive) return;
        player = new api.Player(
          host.current!.appendChild(document.createElement("div")),
          {
            host: "https://www.youtube-nocookie.com",
            videoId: clip,
            playerVars: {
              controls: 0,
              disablekb: 1,
              playsinline: 1,
              rel: 0,
              loop: 1,
              playlist: clip,
              start: shot.start,
              origin: location.origin,
            },
            events: {
              onReady: ({ target }: { target: Player }) => {
                if (!alive) return;
                target.mute();
                target.getIframe().tabIndex = -1;
                setReady(target);
                clearTimeout(timeout);
              },
              onStateChange: ({ data }: { data: number }) => {
                if (alive && data === 1) setStarted(true);
              },
              onError: fail,
              onAutoplayBlocked: () => {
                if (alive) setRequested(false);
              },
            },
          },
        );
      })
      .catch(fail);
    return () => {
      alive = false;
      clearTimeout(timeout);
      player?.destroy();
    };
  }, [load, failed]);
  useEffect(() => {
    if (!ready || failed) return;
    if (!onScreen || !requested) {
      ready.pauseVideo();
      return;
    }
    ready.playVideo();
    const timer = window.setInterval(() => {
      if (ready.getCurrentTime() >= shot.end) ready.seekTo(shot.start, true);
    }, 200);
    return () => clearInterval(timer);
  }, [requested, ready, onScreen, failed]);

  return (
    <section
      className="student-film"
      ref={root}
      aria-labelledby="features-title"
    >
      <div
        ref={host}
        aria-hidden
        className="film-frame"
        data-playing={started && !failed}
      />
      <div className="product-wrap">
        <div className="film-copy">
          <span>FORGE for students</span>
          <h1 id="features-title">Show what you built.</h1>
          <p>
            Turn a class project or hackathon demo into a portfolio a hiring
            team can review. Show the change you made and why you made it.
          </p>
          <div>
            <a href="/signup" className="btn primary">
              Join early access <ArrowUpRight aria-hidden size={18} />
            </a>
            <a href="/demo?view=student">
              See the live preview <ArrowUpRight aria-hidden size={18} />
            </a>
          </div>
        </div>
        {!failed && (
          <button
            className="film-access"
            type="button"
            onClick={() => setRequested(!requested)}
            aria-label={
              requested ? "Pause background video" : "Play background video"
            }
          >
            {requested ? <Pause size={17} /> : <Play size={17} />}
          </button>
        )}
      </div>
    </section>
  );
}

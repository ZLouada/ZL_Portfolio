import { useEffect, useRef, useState } from "react";
import { ArrowDown, Maximize, Minimize, Pause, Play } from "lucide-react";

function Burst() {
  return (
    <svg className="burst" viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 30} 50 50)`}
          d="M44 0h12v51H44z"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export type Motion = { paused: boolean; toggle: () => void };
const duration = 12;
const timestamp = (seconds: number) =>
  "00:" + Math.floor(seconds).toString().padStart(2, "0");

function Transport({
  paused,
  toggle,
  video,
  expanded,
  onExpand,
}: Motion & {
  video: React.RefObject<HTMLVideoElement>;
  expanded: boolean;
  onExpand: () => void;
}) {
  const [time, setTime] = useState(0);
  useEffect(() => {
    const movie = video.current;
    function update() {
      setTime(movie.currentTime);
    }
    movie.addEventListener("timeupdate", update);
    return () => movie.removeEventListener("timeupdate", update);
  }, [video]);
  return (
    <div className="transport" role="group" aria-label="Film controls">
      <button
        type="button"
        className="film-toggle"
        onClick={toggle}
        aria-label={paused ? "Play motion" : "Pause motion"}
        title={paused ? "Play motion" : "Pause motion"}
      >
        {paused ? <Play /> : <Pause />}
      </button>
      <span className="film-time">{timestamp(time)}</span>
      <div className="time-track">
        <div className="ticks">
          <div style={{ width: `${(100 * time) / duration}%` }} />
        </div>
        <input
          aria-label="Film position"
          aria-valuetext={timestamp(time) + " of 00:12"}
          type="range"
          min="0"
          max={duration}
          step="0.1"
          value={time}
          onChange={(event) => {
            const movie = video.current;
            const target = event.target.valueAsNumber;
            if (movie.preload === "none" && !movie.readyState)
              movie.preload = "auto";
            movie.currentTime = target;
            setTime(target);
          }}
        />
      </div>
      <span className="film-time">{timestamp(duration)}</span>
      <button
        title={expanded ? "Exit full screen" : "Full screen"}
        aria-label={expanded ? "Exit full screen" : "Full screen"}
        onClick={onExpand}
        className="expand"
      >
        {expanded ? <Minimize /> : <Maximize />}
      </button>
    </div>
  );
}

function Name({ text }: { text: string }) {
  return (
    <span className="word">
      {text.split("").map((letter, i) => (
        <span
          key={i}
          style={{
            animationDelay: (i + (text === "Louada" ? 5 : 0)) * 36 + "ms",
          }}
        >
          {letter}
        </span>
      ))}
    </span>
  );
}

export function Hero({ paused, toggle }: Motion) {
  const video = useRef<HTMLVideoElement>(null);
  const hero = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const movie = video.current;
    if (paused) {
      movie.pause();
      return;
    }
    let visible = false;
    let disposed = false;
    function sync() {
      if (disposed) return;
      if (!visible || document.hidden) movie.pause();
      else
        movie.play().catch((error) => {
          if (!disposed && error.name !== "AbortError") setBlocked(true);
        });
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.01;
        sync();
      },
      { threshold: 0.01 },
    );
    observer.observe(movie);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused]);

  useEffect(() => {
    function syncScreen() {
      setExpanded(document.fullscreenElement === hero.current);
    }
    document.addEventListener("fullscreenchange", syncScreen);
    return () => document.removeEventListener("fullscreenchange", syncScreen);
  }, []);

  function playPause() {
    if (failed) video.current.load();
    if (paused || !blocked) toggle();
    if (paused || blocked) video.current.play().catch(() => setBlocked(true));
    else video.current.pause();
  }

  async function expand() {
    if (document.fullscreenElement) return document.exitFullscreen();
    const movie = video.current as HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
    };
    if (hero.current.requestFullscreen) {
      try {
        await hero.current.requestFullscreen();
        return;
      } catch {
        /* Fall back to the native player. */
      }
    }
    if (movie.webkitEnterFullscreen && movie.readyState > 0)
      movie.webkitEnterFullscreen();
    else window.open(movie.currentSrc || "/current.mp4", "_blank", "noopener");
  }

  return (
    <section className="hero" ref={hero}>
      <h1 aria-label="Zakaria Louada">
        <Name text="Zakaria" /> <Name text="Louada" />
        <span className="signature">
          <Burst />
        </span>
      </h1>
      <div className="cinema">
        <video
          ref={video}
          width="1664"
          height="624"
          aria-label="Current, a looping animation of interwoven blue ribbons"
          poster="/current.webp"
          muted
          playsInline
          loop
          preload="none"
          disablePictureInPicture
          onPlaying={() => {
            setBlocked(false);
            setFailed(false);
          }}
          onError={() => {
            setFailed(true);
            setBlocked(true);
          }}
        >
          <source
            src="/current-small.mp4"
            type="video/mp4"
            media="(max-width: 760px)"
          />
          <source src="/current.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="baseline">
        <p>
          Fractional CTO <em>&amp;</em>
          <br />
          Economic Systems Strategist
        </p>
        <a href="#work" className="scroll-link">
          <span>
            <ArrowDown />
            <ArrowDown />
          </span>{" "}
          Scroll to explore
        </a>
        {failed && (
          <span role="status" className="playback-error">
            Film unavailable. Press play to retry.
          </span>
        )}
        <Transport
          video={video}
          paused={paused || blocked}
          toggle={playPause}
          expanded={expanded}
          onExpand={expand}
        />
      </div>
    </section>
  );
}

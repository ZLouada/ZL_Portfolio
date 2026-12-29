import { useEffect, useRef, useState } from "react";
import { Clock } from "./Clock";
import {
  ArrowDown,
  Maximize,
  Minimize,
  Pause,
  Play,
  MoveHorizontal,
} from "lucide-react";

export function Burst() {
  return (
    <svg className="burst" viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${(i * 360) / 14} 50 50)`}
          d="M45 0h10v50H45z"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export type Motion = { paused: boolean; toggle: () => void };
const duration = 12;

function filmSource() {
  const dark = document.documentElement.dataset.theme === "amoled";
  const small = matchMedia("(max-width: 760px)").matches;
  return "/orbit" + (dark ? "-black" : "") + (small ? "-small" : "") + ".mp4";
}

function play(movie: HTMLVideoElement) {
  if (!movie.src) movie.src = filmSource();
  return movie.play();
}

function seek(movie: HTMLVideoElement, time: number) {
  if (!movie.readyState) movie.preload = "auto";
  if (!movie.src) movie.src = filmSource();
  movie.currentTime = time;
}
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
            seek(movie, target);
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

export function Hero({ paused, toggle, dark }: Motion & { dark: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const hero = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);
  const drag = useRef<{ start: number; time: number; playing: boolean } | null>(
    null,
  );

  // Only load the film for the selected theme. The transparent still works
  // on either background before hydration and under reduced motion.
  useEffect(() => {
    const movie = video.current;
    if (!movie.src) return;
    const file = filmSource();
    if (movie.getAttribute("src") === file) return;
    const position = movie.currentTime;
    movie.preload = "none";
    movie.src = file;
    movie.load();
    if (position) seek(movie, position);
  }, [dark]);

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
      if (!visible || document.hidden || drag.current) movie.pause();
      else
        play(movie).catch((error) => {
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
  }, [paused, dark]);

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
    if (paused || blocked) play(video.current).catch(() => setBlocked(true));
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
    else window.open(movie.currentSrc || filmSource(), "_blank", "noopener");
  }

  return (
    <section className="hero" ref={hero}>
      <div className="composition">
        <div className="identity">
          <span className="availability">
            <i /> Available for work
          </span>
          <h1 aria-label="Zakaria Louada">
            <Name text="Zakaria" />{" "}
            <span className="surname">
              <Name text="Louada" />
              <span className="signature">
                <Burst />
              </span>
            </span>
          </h1>
          <p>
            Fractional CTO <em>&amp;</em> <br />
            Economic Systems Strategist
          </p>
        </div>
        <div
          className="cinema"
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0 || failed) return;
            const movie = video.current;
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.current = {
              start: event.clientX,
              time: movie.currentTime,
              playing: !movie.paused,
            };
            movie.pause();
          }}
          onPointerMove={(event) => {
            const player = event.currentTarget;
            if (!paused && event.pointerType === "mouse") {
              const box = player.getBoundingClientRect();
              player.style.setProperty("--x", event.clientX - box.left + "px");
              player.style.setProperty("--y", event.clientY - box.top + "px");
              player.classList.add("tracking");
            }
            if (!drag.current || !event.isPrimary) return;
            const distance =
              (event.clientX - drag.current.start) / player.clientWidth;
            seek(
              video.current,
              (((drag.current.time + duration * distance) % duration) +
                duration) %
                duration,
            );
          }}
          onPointerLeave={(event) =>
            event.currentTarget.classList.remove("tracking")
          }
          onLostPointerCapture={() => {
            if (drag.current?.playing && !paused)
              play(video.current).catch(() => setBlocked(true));
            drag.current = null;
          }}
        >
          <div className="orbit">
            <video
              ref={video}
              width="1024"
              height="1024"
              aria-label="Orbit, a rotating sculpture made of rippled cobalt fins"
              poster="/orbit.webp"
              muted
              playsInline
              loop
              preload="none"
              disablePictureInPicture
              onLoadedData={() => {
                setFailed(false);
              }}
              onPlaying={() => {
                setBlocked(false);
                setFailed(false);
              }}
              onError={() => {
                setFailed(true);
                setBlocked(true);
              }}
            />
          </div>
          <span className="drag-hint" aria-hidden="true">
            <MoveHorizontal size={18} /> Drag
          </span>
          <span className="register" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
      <div className="baseline">
        <a href="#work" className="scroll-link">
          <span>
            <ArrowDown />
            <ArrowDown />
          </span>{" "}
          Scroll to explore
        </a>
        <Clock />
        {failed && (
          <span role="status" className="playback-error">
            Press play to retry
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

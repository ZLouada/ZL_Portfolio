import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Globe2, Plus } from "lucide-react";

const forms = ["Rotor", "Knot", "Helix", "Wave", "Orbit"];

function Clock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Casablanca",
      timeStyle: "medium",
    });
    const update = () => setTime(format.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="clock">
      <Globe2 size={18} /> Casablanca, MA <time>{time}</time>
    </span>
  );
}

function Sculpture({
  index,
  paused,
  change,
}: {
  index: number;
  paused: boolean;
  change: (delta: number) => void;
}) {
  const swipeStart = useRef<number | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef({ index: 0, paused });
  const knot = index === 1;
  const rotor = index === 0;
  useEffect(() => {
    state.current.index = Math.max(0, index - 2);
    state.current.paused = paused;
  }, [index, paused]);
  useEffect(() => {
    if (rotor) return;
    let dispose: () => void;
    let active = true;
    import("./sculpture").then(({ mount }) => {
      if (active) dispose = mount(canvas.current, state.current, knot);
    });
    return () => {
      active = false;
      dispose?.();
    };
  }, [rotor, knot]);

  return (
    <div
      className="figure"
      aria-hidden="true"
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        swipeStart.current = event.clientX;
      }}
      onLostPointerCapture={() => {
        swipeStart.current = null;
      }}
      onPointerUp={(event) => {
        if (!event.isPrimary || swipeStart.current === null) return;
        const distance = event.clientX - swipeStart.current;
        if (Math.abs(distance) > 48) change(distance < 0 ? 1 : -1);
        swipeStart.current = null;
      }}
    >
      <div
        key={rotor ? "rotor" : knot ? "knot" : "stack"}
        className={rotor ? "rotor" : "art"}
      >
        {rotor ? (
          <img src="/rotor.webp" width="1254" height="1254" alt="" />
        ) : (
          <>
            <img src={knot ? "/knot.webp" : `/form-${index - 2}.webp`} alt="" />
            <canvas ref={canvas} />
          </>
        )}
      </div>
      <Plus className="mark tl" />
      <Plus className="mark tr" />
      <Plus className="mark bl" />
      <Plus className="mark br" />
    </div>
  );
}

export function Burst() {
  return (
    <svg
      className="burst"
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 30} 50 50)`}
          d="M44 0H56V51H44Z"
        />
      ))}
    </svg>
  );
}

export function Hero({ paused }: { paused: boolean }) {
  const [index, setIndex] = useState(0);
  const change = (delta: number) =>
    setIndex((i) => (i + delta + forms.length) % forms.length);
  return (
    <section className="hero">
      <div
        className="poster"
        onPointerMove={(event) => {
          if (index !== 0 || paused || event.pointerType === "touch") return;
          const { left, top, width, height } =
            event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty(
            "--mx",
            String((event.clientX - left) / width - 0.5),
          );
          event.currentTarget.style.setProperty(
            "--my",
            String((event.clientY - top) / height - 0.5),
          );
        }}
        onPointerLeave={(event) => event.currentTarget.removeAttribute("style")}
      >
        <div className="identity">
          <div className="status mono">
            <i /> Available for work
          </div>
          <h1>
            <span>
              <b>
                Zak<span>aria</span>
              </b>
            </span>{" "}
            <span>
              <b>
                Louada<em>.</em>
              </b>
            </span>
          </h1>
          <div className="role">
            <Burst />
            <p>
              Fractional CTO &amp;
              <br />
              Economic Systems Strategist
            </p>
          </div>
        </div>
        <Sculpture index={index} paused={paused} change={change} />
      </div>
      <div className="baseline mono">
        <a href="#work" aria-label="Scroll to explore">
          <span className="circle">
            <ArrowDown />
          </span>
          <span>Scroll to explore</span>
        </a>
        <Clock />
        <div
          className="switch"
          role="group"
          aria-label="Sculptures"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") change(-1);
            if (e.key === "ArrowRight") change(1);
          }}
        >
          <span aria-live="polite">
            <em>Fig. 0{index + 1}</em>
            <span className="dash" />
            {forms[index]}
          </span>
          <button
            className="circle"
            aria-label="Previous sculpture"
            onClick={() => change(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            className="circle"
            aria-label="Next sculpture"
            onClick={() => change(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

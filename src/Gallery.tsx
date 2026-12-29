import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const forms = ["Rotor", "Knot", "Helix", "Wave", "Orbit"];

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
          <img
            loading="lazy"
            src="/rotor.webp"
            width="1254"
            height="1254"
            alt=""
          />
        ) : (
          <>
            <img src={knot ? "/knot.webp" : `/form-${index - 2}.webp`} alt="" />
            <canvas ref={canvas} />
          </>
        )}
      </div>
    </div>
  );
}

export function Gallery({ paused }: { paused: boolean }) {
  const [index, setIndex] = useState(0);
  const change = (delta: number) =>
    setIndex((i) => (i + delta + forms.length) % forms.length);
  return (
    <div className="gallery">
      <Sculpture index={index} paused={paused} change={change} />
      <div
        className="switch"
        role="group"
        aria-label="Sculptures"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") change(-1);
          if (e.key === "ArrowRight") change(1);
        }}
      >
        <span aria-live="polite" className="mono">
          <em>0{index + 1}</em> / 0{forms.length} &nbsp; {forms[index]}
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
  );
}

import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { Hero, type Motion } from "./Hero";
import { Gallery } from "./Gallery";
import { PostGrid } from "./Journal";
import { Catalog } from "./Bookstore";

const projects = [
  [
    "AetherTrace",
    "AI infrastructure",
    "A local debugger that lets developers trace requests between AI agents and replay a session to find where it went wrong.",
    "https://github.com/ZLouada/AetherTrace",
    "GitHub",
    "/trace.webp",
  ],
  [
    "GOTHAM-8B",
    "Machine learning",
    "A conversational model fine-tuned from Qwen3-8B-Base, available in 4-bit and 8-bit versions for local use with Ollama or llama.cpp.",
    "https://huggingface.co/ZLouada/GOTHAM-8B",
    "Hugging Face",
    "/gotham.webp",
  ],
];
const approach = [
  [
    "Define the decision",
    "I start with the question the team needs to answer. For a new product, that might be whether a customer can finish one important task without our help.",
  ],
  [
    "Build a small test",
    "I choose one real scenario, agree on what success looks like and build just enough for someone to try it. I watch where they hesitate or ask for help.",
  ],
  [
    "Review the evidence",
    "I compare what happened with the original goal, then weigh the cost of the next change. We decide what to ship, what to revise and what to stop.",
  ],
];
function Heading({
  children,
  index,
  href,
  action,
}: {
  children: string;
  index: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="section-head">
      <h2>
        {children}
        <sup aria-hidden="true">({index})</sup>
      </h2>
      {href && (
        <a className="text-link" href={href}>
          {action}
          <ArrowUpRight />
        </a>
      )}
    </div>
  );
}

function Diagram({ step }: { step: number }) {
  return (
    <svg
      className="diagram"
      viewBox="-100 -100 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      aria-hidden="true"
    >
      {Array.from({ length: 24 }, (_, i) => {
        if (step === 0)
          return (
            <circle
              key={i}
              r="47"
              transform={`rotate(${15 * i}) translate(45 0)`}
            />
          );
        if (step === 1)
          return (
            <rect
              key={i}
              width="124"
              height="124"
              x="-62"
              y="-62"
              transform={`rotate(${i * 4}) scale(${1 - i * 0.03})`}
            />
          );
        return (
          <ellipse key={i} rx="92" ry="35" transform={`rotate(${7.5 * i})`} />
        );
      })}
    </svg>
  );
}

function Method() {
  const [step, setStep] = useState(0);
  return (
    <section id="advisory">
      <div className="blueprint">
        <div className="mono">
          {step >= 0 ? "0" + (step + 1) + " / 03" : "How I work"}
        </div>
        <Diagram step={Math.max(step, 0)} key={step} />
      </div>
      <div className="approach">
        <Heading index="03">How I work</Heading>
        {approach.map(([title, body], i) => (
          <div className="method" key={title}>
            <h3>
              <button
                aria-expanded={i === step}
                aria-controls={"method-" + i}
                onClick={() => setStep(i === step ? -1 : i)}
              >
                <span className="mono">0{i + 1}</span>
                {title}
                <Plus />
              </button>
            </h3>
            <div
              id={"method-" + i}
              className="explanation"
              aria-hidden={step !== i}
            >
              <div>
                <p>{body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Home({ paused, toggle, dark }: Motion & { dark: boolean }) {
  return (
    <main className="home">
      <Hero dark={dark} paused={paused} toggle={toggle} />
      <section id="work">
        <Heading index="01" href="/case-studies" action="Case studies">
          Selected work
        </Heading>
        <div className="projects">
          {projects.map(([title, type, description, url, host, image]) => (
            <a className="project" key={title} href={url}>
              <div
                className="project-art"
                onPointerMove={(e) => {
                  if (paused || e.pointerType === "touch") return;
                  const box = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty(
                    "--x",
                    e.clientX - box.left + "px",
                  );
                  e.currentTarget.style.setProperty(
                    "--y",
                    e.clientY - box.top + "px",
                  );
                }}
              >
                <img
                  src={image}
                  width="1586"
                  height="992"
                  alt=""
                  loading="lazy"
                />
                <span className="float-arrow">
                  <ArrowUpRight />
                </span>
              </div>
              <div className="project-info">
                <div className="project-meta mono">{type}</div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="text-link">
                  View on {host} <ArrowUpRight size={16} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section id="profile">
        <Heading index="02" href="/experience" action="Experience">
          About me
        </Heading>
        <Gallery paused={paused} />
        <div className="bio">
          <div className="intro">
            I’m Zakaria, co-founder and CTO of{" "}
            <a href="/experience">PontLook</a> and a fractional CTO based in{" "}
            <em>Casablanca, Morocco.</em>
          </div>
          <p>
            I work with founders on decisions where engineering meets economics.
            What happens to margins when traffic doubles? How will a pricing
            change affect our customers?
          </p>
          <p>
            I also build open-source tools and write practical guides for small
            teams shipping software with AI.
          </p>
          <a className="text-link" href="/case-studies">
            Inside PontLook <ArrowUpRight />
          </a>
        </div>
      </section>
      <Method />
      <section id="writing">
        <Heading index="04" href="/resources#blog" action="All posts">
          Writing
        </Heading>
        <PostGrid limit={2} />
      </section>
      <section id="books">
        <Heading index="05" href="/e-books" action="All books">
          E-books
        </Heading>
        <Catalog />
      </section>
    </main>
  );
}

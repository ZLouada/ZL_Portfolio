import { Journal, PostGrid } from "./Journal";
import { posts, postPath } from "./posts";
import { getPage, socials } from "./pagesConfig";
import { PortfolioPage } from "./Pages";
import Bookstore from "./Bookstore";
import { books, bookPath, priceLabel } from "./books";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Globe2,
  Pause,
  Play,
  Menu,
  X,
} from "lucide-react";

const nav = {
  "/#work": "Work",
  "/experience": "Experience",
  "/case-studies": "Case studies",
  "/resources": "Resources",
  "/e-books": "Books",
  "/#profile": "About",
};
const projects = [
  [
    "AetherTrace",
    "AI infrastructure",
    "A local debugger that lets developers trace requests between AI agents and replay a session to find where it went wrong.",
    "https://github.com/ZLouada/AetherTrace",
  ],
  [
    "GOTHAM-8B",
    "Machine learning",
    "A conversational model fine-tuned from Qwen3-8B-Base, available in 4-bit and 8-bit versions for local use with Ollama or llama.cpp.",
    "https://huggingface.co/ZLouada/GOTHAM-8B",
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
function Clock() {
  const [date, setDate] = useState<Date | null>(null);
  useEffect(() => {
    setDate(new Date());
    const id = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="clock">
      <Globe2 size={17} /> Casablanca, MA{" "}
      <time>
        {date?.toLocaleTimeString("en-GB", { timeZone: "Africa/Casablanca" }) ??
          "--:--:--"}
      </time>
    </span>
  );
}
function Hero({ paused }: { paused: boolean }) {
  const [index, setIndex] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef({ index: Math.max(0, index - 1), paused });
  useEffect(() => {
    state.current.index = Math.max(0, index - 1);
    state.current.paused = paused;
  }, [index, paused]);
  const showKnot = index === 0;
  useEffect(() => {
    let dispose: () => void;
    let active = true;

    import("./sculpture").then(({ mount }) => {
      if (active) dispose = mount(canvas.current, state.current, showKnot);
    });
    return () => {
      active = false;
      dispose?.();
    };
  }, [showKnot]);
  return (
    <section className="hero">
      <div className="poster">
        <h1>
          <span>Zakaria</span>{" "}
          <span>
            Louada<em>.</em>
          </span>
        </h1>
        <div
          className="art"
          key={showKnot ? "knot" : "stack"}
          aria-hidden="true"
        >
          <img
            src={showKnot ? "/knot.webp" : `/form-${index - 1}.webp`}
            alt=""
          />
          <canvas ref={canvas} />
        </div>
        <div className="status mono">
          <i /> Available for work
        </div>
        <p>
          Fractional CTO <em>&amp;</em>
          <br />
          Economic Systems
          <br />
          Strategist
        </p>
      </div>
      <div className="baseline mono">
        <a href="#work">
          <span className="circle">
            <ArrowDown />
          </span>
          Scroll to explore
        </a>
        <Clock />
        <div className="switch">
          <span key={index} aria-live="polite">
            {["Knot", "Helix", "Wave", "Orbit"][index]} &nbsp; 0{index + 1} / 04
          </span>
          <button
            className="circle"
            aria-label="Previous sculpture"
            onClick={() => setIndex((index + 3) % 4)}
          >
            <ArrowLeft />
          </button>
          <button
            className="circle"
            aria-label="Next sculpture"
            onClick={() => setIndex((index + 1) % 4)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
function Graphic({ index }: { index: number }) {
  return (
    <svg
      className="graphic"
      viewBox="-200 -100 400 200"
      fill="none"
      stroke="currentColor"
      strokeWidth=".75"
      aria-hidden="true"
    >
      {Array.from({ length: 44 }, (_, i) =>
        index === 0 ? (
          <ellipse
            key={i}
            rx="108"
            ry="42"
            transform={`rotate(${i * 4.1}) translate(32 0)`}
          />
        ) : (
          <path
            key={i}
            d={`M-210 ${i * 5 - 100} Q -120 -140 0 ${i * 6 - 100} T210 ${i * 4 - 100}`}
          />
        ),
      )}
    </svg>
  );
}
function Heading({ num, children }: { num: string; children: string }) {
  return (
    <h2>
      <sup>({num})</sup>
      {children}
      <em>.</em>
    </h2>
  );
}
function Footer({ contact }: { contact: boolean }) {
  return (
    <footer id="contact">
      {!contact && (
        <>
          <div className="mono">Get in touch</div>
          <a className="talk" href="/contact">
            Let’s talk <ArrowUpRight />
          </a>
        </>
      )}
      <div className="end mono">
        <span>© {new Date().getFullYear()} Zakaria Louada</span>
        {Object.entries(socials).map(([name, url]) => (
          <a key={name} href={url}>
            {name} <ArrowUpRight />
          </a>
        ))}
        <a href="#top">
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
const paths = {
  work: "work",

  portfolio: "top",
  services: "advisory",
  about: "profile",

  books: "books",
};
export default function App({ pathname = "/" }: { pathname?: string }) {
  const path = pathname
    .replace(/(index)?\.html$/, "")
    .split("/")
    .filter(Boolean)
    .join("/");
  const book = books.find((item) => bookPath(item) === "/" + path);
  const store = path === "e-books" || Boolean(book);
  const post = posts.find((item) => postPath(item) === "/" + path);
  const journal = Boolean(post);
  const page = getPage(path === "blog" ? "/resources" : "/" + path);
  const [menu, setMenu] = useState(false);
  const [paused, setPaused] = useState(false);
  const [motionChosen, setMotionChosen] = useState(false);
  useEffect(() => {
    setPaused(matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (path === "blog") {
      location.replace("/resources#blog");
      return;
    }
    if (!path && location.hash === "#pontlook") {
      location.replace("/experience");
      return;
    }
    const target = location.hash.slice(1) || paths[path];
    document.getElementById(target)?.scrollIntoView({ behavior: "instant" });
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("seen");
      }),
    );
    document
      .querySelectorAll("article,details,.venture,.project,footer,h2,.bio")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);
  if (
    !journal &&
    !store &&
    !page &&
    path &&
    path !== "index.html" &&
    !Object.prototype.hasOwnProperty.call(paths, path)
  )
    return (
      <main className="missing">
        <h2>
          404<em>.</em>
        </h2>
        <a className="cta" href="/">
          Back to portfolio <ArrowUpRight />
        </a>
      </main>
    );
  return (
    <div
      id="top"
      className={paused ? "paused" : motionChosen ? "motion-enabled" : ""}
    >
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setMenu(false);
        }}
      >
        <a
          href={journal || store || page ? "/" : "#top"}
          aria-label="Zakaria Louada home"
          onClick={() => setMenu(false)}
        >
          <img width="58" src="/favicon.svg" alt="" />
        </a>
        <nav className={menu ? "open" : ""}>
          {Object.entries(nav).map(([id, label]) => (
            <a
              key={id}
              href={id}
              aria-current={
                "/" + path === id ||
                (journal && id === "/resources") ||
                (store && id === "/e-books")
                  ? "location"
                  : undefined
              }
              onClick={() => setMenu(false)}
            >
              {label}
              {id === "/e-books" && <sup>02</sup>}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            aria-label={paused ? "Play motion" : "Pause motion"}
            onClick={() => {
              setMotionChosen(true);
              setPaused(!paused);
            }}
          >
            {paused ? <Play /> : <Pause />}
          </button>
          <a className="cta" href="/contact" onClick={() => setMenu(false)}>
            Contact <ArrowUpRight size={18} />
          </a>
          <button
            className="menu"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {post ? (
        <Journal post={post} />
      ) : page ? (
        <PortfolioPage page={page} />
      ) : store ? (
        <Bookstore book={book} />
      ) : (
        <main>
          <Hero paused={paused} />
          <section id="work">
            <Heading num="01">Selected work</Heading>
            {projects.map(([title, type, description, url], i) => (
              <a className="project" key={title} href={url}>
                <Graphic index={i} />
                <div>
                  <div className="mono">{type}</div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <span className="circle">
                  <ArrowUpRight />
                </span>
              </a>
            ))}
          </section>

          <section id="writing">
            <div className="writing-heading">
              <Heading num="02">Writing</Heading>
              <a href="/resources#blog">
                All posts <ArrowUpRight />
              </a>
            </div>
            <PostGrid limit={2} />
          </section>
          <section id="advisory">
            <Heading num="03">How I work</Heading>
            <ol className="approach">
              {approach.map(([title, body], i) => (
                <li key={title}>
                  <em aria-hidden="true">0{i + 1}</em>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </section>
          <section id="books">
            <Heading num="04">E-books</Heading>
            <div className="shelf">
              {books.map((book) => (
                <article key={book.slug}>
                  <a href={bookPath(book)}>
                    <img
                      loading="lazy"
                      width="1005"
                      height="566"
                      src={"/" + book.img + ".png"}
                      alt={book.title}
                    />
                    <h3>
                      {book.title} <em>{priceLabel(book)}</em>
                    </h3>
                    <p>{book.description}</p>
                    <span className="cta">
                      Explore book <ArrowRight />
                    </span>
                  </a>
                </article>
              ))}
            </div>
          </section>
          <section id="profile">
            <Heading num="05">About me</Heading>
            <div className="bio">
              I’m Zakaria, co-founder and CTO of{" "}
              <a href="/experience">PontLook</a> and a fractional CTO based in{" "}
              <em>Casablanca, Morocco.</em>
              <p>
                I work with founders on decisions where engineering meets
                economics. What happens to margins when traffic doubles? How
                will a pricing change affect our customers?
              </p>
              <p>
                I also build open-source tools and write practical guides for
                small teams shipping software with AI.
              </p>
            </div>
          </section>
        </main>
      )}
      <Footer contact={path === "contact"} />
    </div>
  );
}

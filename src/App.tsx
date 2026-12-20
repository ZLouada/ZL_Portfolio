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
  Copy,
  Check,
  Plus,
} from "lucide-react";

const nav = {
  work: "Work",
  pontlook: "PontLook",
  advisory: "Expertise",
  books: "Books",
  profile: "About",
};
const projects = [
  [
    "AetherTrace",
    "AI infrastructure",
    "A local debugger that lets developers trace requests between AI agents and replay a session to find where it went wrong.",
    "AetherTrace",
  ],
  [
    "Gotham",
    "Machine learning",
    "An 80.6 million parameter language model trained from scratch on human-written English, with support for multi-turn conversations.",
    "GOTHAM-",
  ],
];
const expertise = [
  [
    "Fractional CTO",
    "I help founders decide what to build next, who should own it and which technical risks to address before the next funding round.",
  ],
  [
    "Distributed systems",
    "I map how requests move through a product, find bottlenecks under load and design recovery paths for service failures.",
  ],
  [
    "Economic design",
    "I model how buyers and sellers respond to changes in pricing, rewards and platform rules.",
  ],
  [
    "Cloud economics",
    "I trace infrastructure spend back to individual features and customers so teams can see what each new user costs.",
  ],
];
const books = [
  {
    title: "Engineering Judgment",
    price: "$20",
    img: "judgment",
    slug: "engineering-judgment",
    description:
      "How do you know when AI-written code is ready to ship? Follow a startup through 16 workflows, then practice with the labs and 101-file toolkit.",
  },
  {
    title: "The AI-Native CTO",
    price: "$0+",
    img: "cto",
    slug: "ai-native-cto",
    description:
      "Decide what to delegate to AI, plan parallel tasks and rehearse a release. Includes worked examples, exercises and a seven-day guide.",
  },
];
const email = "louadazakaria@gmail.com";
function Clock() {
  const [date, setDate] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="clock">
      <Globe2 size={17} /> Casablanca, MA{" "}
      <time>
        {date.toLocaleTimeString("en-GB", { timeZone: "Africa/Casablanca" })}
      </time>
    </span>
  );
}
function Hero({ paused }: { paused: boolean }) {
  const [index, setIndex] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef({ index, paused });
  useEffect(() => {
    state.current.index = index;
    state.current.paused = paused;
  }, [index, paused]);
  useEffect(() => {
    let dispose: () => void;
    let active = true;
    import("./sculpture").then(({ mount }) => {
      if (active) dispose = mount(canvas.current, state.current);
    });
    return () => {
      active = false;
      dispose?.();
    };
  }, []);
  return (
    <section className="hero">
      <div className="intro">
        <div className="status mono">
          <i />
          Available for work
        </div>
        <h1>
          <span>
            <b>Zakaria</b>
          </span>{" "}
          <span>
            <b>
              Louada<em>.</em>
            </b>
          </span>
        </h1>
        <p>
          Fractional CTO &amp; Economic
          <br />
          Systems Strategist
        </p>
      </div>
      <div className="art" aria-hidden="true">
        <div className="shadow" />
        <img src={`/form-${index}.webp`} alt="" />
        <canvas ref={canvas} />
        <Plus />
        <Plus />
        <Plus />
        <Plus />
      </div>
      <div className="baseline mono">
        <a href="#work" aria-label="Scroll to work">
          <span className="circle">
            <ArrowDown />
          </span>
          Scroll to explore
        </a>
        <Clock />
        <div className="switch">
          <span key={index} aria-live="polite">
            <em>Fig. 0{index + 1}</em> / {["Helix", "Wave", "Orbit"][index]}
          </span>
          <button
            className="circle"
            aria-label="Previous sculpture"
            onClick={() => setIndex((index + 2) % 3)}
          >
            <ArrowLeft />
          </button>
          <button
            className="circle"
            aria-label="Next sculpture"
            onClick={() => setIndex((index + 1) % 3)}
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
function PontLook() {
  return (
    <section id="pontlook">
      <Heading num="02">PontLook</Heading>
      <div className="venture">
        <svg viewBox="0 0 480 320" aria-hidden="true">
          {Array.from({ length: 42 }, (_, i) => (
            <path
              key={i}
              d={`M-10 ${50 + i * 5.4} C170 ${-130 + i * 8},310 ${450 - i * 8},490 ${270 - i * 5.4}`}
            />
          ))}
        </svg>
        <div>
          <div className="mono">Firstnestcare, LLC · 2026 – Present</div>
          <h3>Co-founder &amp; CTO</h3>
          <p>
            I co-founded PontLook to help companies find vetted training
            providers for their teams.
          </p>
          <p>
            I designed the marketplace architecture and built the platform
            through launch, from the database in Supabase to the customer
            interface in Next.js. I also set up Payload CMS and deployed the
            platform on Vercel.
          </p>
          <p>
            Today I lead the technical roadmap. I work with my co-founders to
            decide what to build next and take each feature from data model to
            release.
          </p>
        </div>
      </div>
    </section>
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
function Contact() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy email", email);
    }
  }
  return (
    <footer id="contact">
      <div className="mono">Get in touch</div>
      <a className="talk" href={"mailto:" + email}>
        Let’s talk <ArrowUpRight />
      </a>
      <div className="email">
        <a href={"mailto:" + email}>{email}</a>
        <button aria-label="Copy email" onClick={copy}>
          {copied ? <Check /> : <Copy />}
        </button>
      </div>
      <div className="end mono">
        <span>© {new Date().getFullYear()} Zakaria Louada</span>
        <a href="https://github.com/ZLouada">
          GitHub <ArrowUpRight />
        </a>
        <a href="#top">
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
const paths = {
  work: "work",
  pontlook: "pontlook",
  portfolio: "top",
  services: "advisory",
  about: "profile",
  contact: "contact",
  books: "books",
};
const path = location.pathname.split("/").filter(Boolean).join("/");
export default function App() {
  const [menu, setMenu] = useState(false);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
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
  }, []);
  if (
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
    <div id="top" className={paused ? "paused" : ""}>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setMenu(false);
        }}
      >
        <a
          href="#top"
          aria-label="Zakaria Louada home"
          onClick={() => setMenu(false)}
        >
          <img width="58" src="/favicon.svg" alt="" />
        </a>
        <nav className={menu ? "open" : ""}>
          {Object.entries(nav).map(([id, label]) => (
            <a key={id} href={"#" + id} onClick={() => setMenu(false)}>
              {label}
              {id === "books" && <sup>02</sup>}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            aria-label={paused ? "Play motion" : "Pause motion"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
          <a className="cta" href="#contact" onClick={() => setMenu(false)}>
            Let’s talk <ArrowUpRight size={18} />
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
      <main>
        <Hero paused={paused} />
        <section id="work">
          <Heading num="01">Selected work</Heading>
          {projects.map(([title, type, description, repo], i) => (
            <a
              className="project"
              key={title}
              href={"https://github.com/ZLouada/" + repo}
            >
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
        <PontLook />
        <section id="advisory">
          <Heading num="03">Expertise</Heading>
          {expertise.map(([title, body], i) => (
            <details key={title} open={i === 0}>
              <summary>
                <span className="mono">0{i + 1}</span>
                {title}
                <Plus />
              </summary>
              <p>{body}</p>
            </details>
          ))}
        </section>
        <section id="books">
          <Heading num="04">E-books</Heading>
          <div className="shelf">
            {books.map((book) => (
              <article key={book.slug}>
                <a href={"https://7689923679734.gumroad.com/l/" + book.slug}>
                  <img
                    width="1005"
                    height="566"
                    src={"/" + book.img + ".png"}
                    alt={book.title}
                  />
                  <h3>
                    {book.title} <em>{book.price}</em>
                  </h3>
                  <p>{book.description}</p>
                  <span className="cta">
                    {book.price === "$0+"
                      ? "Pay what you want"
                      : "Get the book"}{" "}
                    on Gumroad <ArrowUpRight />
                  </span>
                </a>
              </article>
            ))}
          </div>
        </section>
        <section id="profile">
          <Heading num="05">About me</Heading>
          <div className="bio">
            I’m Zakaria, co-founder and CTO of <a href="#pontlook">PontLook</a>{" "}
            and a fractional CTO based in <em>Casablanca, Morocco.</em>
            <p>
              I work with founders on decisions where engineering meets
              economics. What happens to margins when traffic doubles? How will
              a pricing change affect the people on both sides of a marketplace?
            </p>
            <p>
              I also build open-source tools and write practical guides for
              small teams shipping software with AI.
            </p>
          </div>
        </section>
      </main>
      <Contact />
    </div>
  );
}

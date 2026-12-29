import { Journal, PostGrid } from "./Journal";
import { posts, postPath } from "./posts";
import { getPage, socials } from "./pagesConfig";
import { PortfolioPage } from "./Pages";
import Bookstore, { Catalog } from "./Bookstore";
import { books, bookPath } from "./books";
import { Hero, Burst } from "./Hero";
import { useState, useEffect } from "react";
import { ArrowUpRight, ArrowUp, Play, Menu, X } from "lucide-react";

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
  num,
  children,
  href,
  action,
}: {
  num: string;
  children: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="section-head">
      <h2>
        {children}
        <sup>[ {num} ]</sup>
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

function Footer({ contact }: { contact: boolean }) {
  return (
    <footer id="contact">
      {!contact && (
        <>
          <div className="mono">
            <Burst />
            Get in touch
          </div>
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
        if (e.isIntersecting) {
          e.target.classList.add("seen");
          observer.unobserve(e.target);
        }
      }),
    );
    document
      .querySelectorAll(
        ".venture,.project,footer,h2,.bio,.story,.listing,.approach li",
      )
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
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setMenu(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") setMenu(false);
        }}
      >
        <a
          href={journal || store || page ? "/" : "#top"}
          className="brand"
          aria-label="Zakaria Louada home"
          onClick={() => setMenu(false)}
        >
          <img width="62" src="/favicon.svg" alt="" />
        </a>
        <nav id="navigation" className={menu ? "open" : ""}>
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
              {id === "/e-books" && (
                <sup>{String(books.length).padStart(2, "0")}</sup>
              )}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            title={paused ? "Play motion" : "Pause motion"}
            aria-label={paused ? "Play motion" : "Pause motion"}
            onClick={() => {
              setMotionChosen(true);
              setPaused(!paused);
            }}
          >
            {paused ? (
              <Play />
            ) : (
              <span className="meter" aria-hidden="true">
                <b />
                <b />
                <b />
                <b />
                <b />
              </span>
            )}
          </button>
          <a className="cta" href="/contact" onClick={() => setMenu(false)}>
            Let’s talk <ArrowUpRight size={18} />
          </a>
          <button
            className="menu"
            aria-label="Menu"
            aria-controls="navigation"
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
            {projects.map(([title, type, description, url, host, image]) => (
              <a className="project" key={title} href={url}>
                <div className="project-art">
                  <img
                    src={image}
                    width="1586"
                    height="992"
                    alt=""
                    loading="lazy"
                  />
                </div>
                <div>
                  <div className="mono">{type}</div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="text-link">
                    View on {host}
                    <ArrowUpRight />
                  </span>
                </div>
              </a>
            ))}
          </section>
          <section id="writing">
            <Heading num="02" href="/resources#blog" action="All posts">
              Writing
            </Heading>
            <PostGrid limit={2} />
          </section>
          <section id="advisory">
            <Heading num="03">How I work</Heading>
            <ol className="approach">
              {approach.map(([title, body], i) => (
                <li key={title}>
                  <Diagram step={i} />
                  <div className="mono">Step 0{i + 1}</div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </section>
          <section id="books">
            <Heading num="04" href="/e-books" action="All books">
              E-books
            </Heading>
            <Catalog />
          </section>
          <section id="profile">
            <Heading num="05">About me</Heading>
            <div className="bio">
              <div className="intro">
                I’m Zakaria, co-founder and CTO of{" "}
                <a href="/experience">PontLook</a> and a fractional CTO based in{" "}
                <em>Casablanca, Morocco.</em>
              </div>
              <div>
                <p>
                  I work with founders on decisions where engineering meets
                  economics. What happens to margins when traffic doubles? How
                  will a pricing change affect our customers?
                </p>
                <p>
                  I also build open-source tools and write practical guides for
                  small teams shipping software with AI.
                </p>
                <a className="text-link" href="/experience">
                  My experience <ArrowUpRight />
                </a>
              </div>
            </div>
          </section>
        </main>
      )}
      <Footer contact={path === "contact"} />
    </div>
  );
}

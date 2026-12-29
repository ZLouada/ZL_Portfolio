import { Journal } from "./Journal";
import { posts, postPath } from "./posts";
import { getPage, socials } from "./pagesConfig";
import { PortfolioPage } from "./Pages";
import Bookstore from "./Bookstore";
import { books, bookPath } from "./books";
import { Home } from "./Home";
import { useState, useEffect } from "react";
import { ArrowUpRight, ArrowUp, Play, Menu, X, Globe2 } from "lucide-react";

const nav = {
  "/#work": "Work",
  "/experience": "Experience",
  "/case-studies": "Case studies",
  "/resources": "Resources",
  "/e-books": "Books",
  "/#profile": "About",
};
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

function Footer({ contact }: { contact: boolean }) {
  return (
    <footer id="contact">
      {!contact && (
        <>
          <div className="tail-head mono">
            <span>Get in touch</span>
            <Clock />
          </div>
          <a className="talk" aria-label="Let’s talk" href="/contact">
            <span data-copy="Let’s talk">Let’s talk</span>
            <ArrowUpRight />
          </a>
        </>
      )}
      <div className="end">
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
  // Wait for the browser's motion and data preferences before downloading the film.
  const [paused, setPaused] = useState<boolean | null>(null);
  const [motionChosen, setMotionChosen] = useState(false);
  useEffect(() => {
    if (motionChosen) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const network = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    const sync = () => setPaused(preference.matches || !!network?.saveData);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, [motionChosen]);
  useEffect(() => {
    if (menu)
      document
        .querySelector<HTMLElement>("#navigation a")
        ?.focus({ preventScroll: true });
  }, [menu]);
  function toggleMotion() {
    setMotionChosen(true);
    setPaused((p) => !p);
  }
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
        ".venture,.project,footer,h2,.bio,.story,.listing,.gallery,.approach,.sample,.chapter,.reach,.reading > img",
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
          if (e.key === "Escape" && menu) {
            setMenu(false);
            e.currentTarget.querySelector<HTMLButtonElement>(".menu")?.focus();
          }
        }}
      >
        <div className="lockup">
          <a
            href={journal || store || page ? "/" : "#top"}
            className="brand"
            aria-label="Zakaria Louada home"
            onClick={() => setMenu(false)}
          >
            <img width="62" src="/favicon.svg" alt="" />
          </a>
          <span className="availability">
            <i /> Available for work
          </span>
        </div>
        <nav id="navigation" className={menu ? "open" : ""}>
          {Object.entries(nav).map(([id, label]) => (
            <a
              key={id}
              href={id}
              aria-label={label}
              aria-current={
                "/" + path === id ||
                (journal && id === "/resources") ||
                (store && id === "/e-books")
                  ? "location"
                  : undefined
              }
              onClick={() => setMenu(false)}
            >
              <span className="roll" data-copy={label}>
                {label}
              </span>
              {id === "/e-books" && (
                <sup>{String(books.length).padStart(2, "0")}</sup>
              )}
            </a>
          ))}
        </nav>
        <div className="actions">
          {(journal || store || page) && (
            <button
              title={paused ? "Play motion" : "Pause motion"}
              aria-label={paused ? "Play motion" : "Pause motion"}
              onClick={toggleMotion}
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
          )}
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
        <Home paused={paused !== false} toggle={toggleMotion} />
      )}
      <Footer contact={path === "contact"} />
    </div>
  );
}

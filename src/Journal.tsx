import { bookPath } from "./books";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { posts, postPath, type Post } from "./posts";

export function PostGrid({ limit = posts.length }: { limit?: number }) {
  return (
    <div className="post-grid">
      {posts.slice(0, limit).map((post, i) => (
        <a key={post.slug} href={postPath(post)} className="story">
          <div>
            <img
              src={"/" + post.image + ".webp"}
              width="1672"
              height="941"
              loading="lazy"
              alt={post.alt}
            />
          </div>
          <span className="mono">
            <em>
              {String(i + 1).padStart(2, "0")} /{" "}
              {String(posts.length).padStart(2, "0")}
            </em>{" "}
            {post.category}
          </span>
          <h3>
            {post.title}
            <ArrowUpRight />
          </h3>
        </a>
      ))}
    </div>
  );
}
function Summary({ post }: { post: Post }) {
  const [open, setOpen] = useState(false);
  return (
    <aside className="takeaway" aria-label="Article summary">
      <button
        className="mono"
        type="button"
        aria-expanded={open}
        aria-controls="summary-content"
        onClick={() => setOpen(!open)}
      >
        Summary <ChevronDown size={18} />
      </button>
      <div id="summary-content">
        <div className="mono">Summary</div>
        <p>{post.summary}</p>
        <ol>
          {post.sections.map(([heading], i) => (
            <li key={heading}>
              <a href={"#part-" + (i + 1)} onClick={() => setOpen(false)}>
                <em className="mono">0{i + 1}</em>
                {heading}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}
export function Journal({ post }: { post: Post }) {
  const next = posts[(posts.indexOf(post) + 1) % posts.length];
  return (
    <main className="reading">
      <div className="byline mono">
        <a href="/resources#blog">
          <ArrowLeft size={17} />
          Resources
        </a>
        <em>{post.category}</em>
      </div>
      <h1>{post.title}</h1>
      <div className="byline mono">
        <span>By Zakaria Louada</span>
        <span>
          {post.book.title} / {typeof post.page === "number" ? "p." : "pp."}{" "}
          {post.page}
        </span>
      </div>
      <img
        src={"/" + post.image + ".webp"}
        alt={post.alt}
        width="1672"
        height="941"
      />
      <div className="reading-layout">
        <Summary post={post} />
        <div className="prose">
          <p>{post.description}</p>
          {post.sections.map(([heading, ...paragraphs], i) => (
            <div key={heading}>
              <h2 id={"part-" + (i + 1)}>{heading}</h2>
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ))}
          <a className="source" href={bookPath(post.book)}>
            Adapted from <strong>{post.book.title}</strong>,{" "}
            {typeof post.page === "number" ? "page" : "pages"} {post.page}. Get
            the book <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
      <a className="next-story" href={postPath(next)}>
        <em className="mono">Read next</em>
        {next.title}
        <ArrowRight />
      </a>
    </main>
  );
}

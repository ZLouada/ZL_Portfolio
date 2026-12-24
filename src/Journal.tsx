import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { posts, postPath, type Post } from "./posts";

export function PostGrid() {
  return (
    <div className="post-grid">
      {posts.map((post, i) => (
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
            <em>0{i + 1} / 04</em> {post.category}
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
export function Journal({ post }: { post?: Post }) {
  if (!post)
    return (
      <main className="editorial">
        <h1>
          Blog<em>.</em>
        </h1>
        <PostGrid />
      </main>
    );
  const next = posts[(posts.indexOf(post) + 1) % posts.length];
  return (
    <main className="reading">
      <div className="byline mono">
        <a href="/blog">
          <ArrowLeft size={17} />
          All posts
        </a>
        <em>{post.category}</em>
      </div>
      <h1>{post.title}</h1>
      <div className="byline mono">
        <span>By Zakaria Louada</span>
        <span>The AI-Native CTO / p. {post.page}</span>
      </div>
      <img
        src={"/" + post.image + ".webp"}
        alt={post.alt}
        width="1672"
        height="941"
      />
      <div className="prose">
        <p>{post.description}</p>
        {post.sections.map(([heading, ...paragraphs]) => (
          <div key={heading}>
            <h2>{heading}</h2>
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        ))}
        <a className="source" href="/e-books/ai-native-cto">
          Adapted from <strong>The AI-Native CTO</strong>, page {post.page}. Get
          the book <ArrowUpRight size={18} />
        </a>
      </div>
      <a className="next-story" href={postPath(next)}>
        <em className="mono">Read next</em>
        {next.title}
        <ArrowRight />
      </a>
    </main>
  );
}

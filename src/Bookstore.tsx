import { useEffect, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { type Book, books, bookPath, gumroad, priceLabel } from "./books";

function Cover({ book, lazy = false }: { book: Book; lazy?: boolean }) {
  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch" || e.currentTarget.closest(".paused")) return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--tilt",
      ((e.clientX - box.left) / box.width - 0.5) * 25 + "deg",
    );
    e.currentTarget.style.setProperty(
      "--lift",
      ((e.clientY - box.top) / box.height - 0.5) * -18 + "deg",
    );
  }
  return (
    <div
      className={"stage " + book.img}
      style={{ viewTransitionName: "cover-" + book.img }}
      onPointerMove={tilt}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--lift");
        e.currentTarget.style.removeProperty("--tilt");
      }}
    >
      <div className="volume">
        <img
          loading={lazy ? "lazy" : "eager"}
          src={"/" + book.img + ".png"}
          width="1005"
          height="566"
          alt={book.title + " by Zakaria Louada"}
        />
      </div>
    </div>
  );
}

function Purchase({ book }: { book: Book }) {
  useEffect(() => {
    if (
      document.querySelector('script[src="https://gumroad.com/js/gumroad.js"]')
    )
      return;
    const script = document.createElement("script");
    script.src = "https://gumroad.com/js/gumroad.js";
    document.head.appendChild(script);
  }, []);
  return (
    <div className="checkout">
      <a className="cta" href={gumroad(book)}>
        {book.price
          ? "Get the e-book · " + priceLabel(book)
          : "Get the e-book · $0+"}{" "}
        <ArrowUpRight size={20} />
      </a>
      <small>
        {!book.price && "Enter 0 for a free copy or choose your price. "}
        Checkout and digital delivery by Gumroad.
      </small>
    </div>
  );
}

export function Catalog() {
  return (
    <div className="catalog">
      {books.map((item) => (
        <a className="listing" href={bookPath(item)} key={item.slug}>
          <Cover book={item} lazy />
          <div className="mono">
            {item.edition} edition · {item.pages} pages
          </div>
          <h2>
            {item.title} <em>{priceLabel(item)}</em>
          </h2>
          <p>{item.description}</p>
          <span>
            Explore book <ArrowRight size={18} />
          </span>
        </a>
      ))}
    </div>
  );
}

export default function Bookstore({ book }: { book?: Book }) {
  if (!book)
    return (
      <main className="store">
        <div className="store-title">
          <h1>
            E-books<em>.</em>
          </h1>
          <p>
            Practical guides for founders and engineers leading teams with AI.
            <br />
            <strong>By Zakaria Louada</strong>
          </p>
        </div>
        <Catalog />
      </main>
    );
  const other = books.find((item) => item.slug !== book.slug)!;
  return (
    <main className="store">
      <a className="all-books mono" href="/e-books">
        <ArrowLeft size={17} />
        All e-books
      </a>
      <div className="book-lead">
        <Cover book={book} />
        <div>
          <div className="mono">{book.edition} edition · By Zakaria Louada</div>
          <h1>
            {book.title}
            <em>.</em>
          </h1>
          <p>{book.description}</p>
          <div className="formats mono">
            {book.pages} pages · English · PDF + ZIP
          </div>
          <Purchase book={book} />
        </div>
      </div>
      <div className="contents">
        <h2>
          What’s inside<em>.</em>
        </h2>
        <ol>
          {book.inside.map((line, i) => (
            <li key={line}>
              <em className="mono">0{i + 1}</em>
              <p>{line}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="sample">
        <div className="mono">Workflow preview · Sample exercise</div>
        <h2>{book.preview.title}</h2>
        <p>{book.preview.situation}</p>
        <p>
          <strong>{book.preview.prompt}</strong>
        </p>
        <details>
          <summary>
            Suggested answer <Plus />
          </summary>
          <p>{book.preview.answer}</p>
        </details>
      </div>
      <a href={bookPath(other)} className="next-book">
        <span className="mono">Also by Zakaria</span>
        {other.title} <ArrowRight />
      </a>
    </main>
  );
}

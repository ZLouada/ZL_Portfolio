import { posts, postPath } from "./posts";
import { pages as pagesByRoute, getPage, socials } from "./pagesConfig";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import App from "./App";
import { books, type Book, bookPath, gumroad } from "./books";

const origin = "https://zlouada.runs-on.dev";
const author = {
  "@type": "Person",
  "@id": origin + "/#zakaria-louada",
  name: "Zakaria Louada",
  url: origin + "/",
  jobTitle: "Fractional CTO",
  homeLocation: { "@type": "City", name: "Casablanca, Morocco" },
  worksFor: { "@type": "Organization", name: "PontLook" },
  sameAs: [...Object.values(socials), "https://huggingface.co/ZLouada"],
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": origin + "/#website",
  url: origin + "/",
  name: author.name,
  publisher: { "@id": author["@id"] },
};

function bookData(book: Book) {
  return {
    "@type": "Book",
    name: book.title,
    author,
    description: book.description,
    bookFormat: "https://schema.org/EBook",
    numberOfPages: book.pages,
    inLanguage: "en",
    image: origin + "/" + book.img + ".png",
    url: origin + bookPath(book),
    offers: {
      "@type": "Offer",
      url: gumroad(book),
      priceCurrency: "USD",
      price: book.price,
    },
  };
}

function metadata(route: string) {
  const book = books.find((item) => bookPath(item) === route);
  const home = route === "/";
  const post = posts.find((p) => postPath(p) === route);
  const page = post ? { ...post, type: "BlogPosting" } : getPage(route);
  const title = page
    ? page.title + " | Zakaria Louada"
    : book
      ? book.title + " | Zakaria Louada"
      : home
        ? "Zakaria Louada | Fractional CTO & PontLook Co-Founder"
        : "E-books on AI & Engineering Leadership | Zakaria Louada";
  const description =
    page?.description ??
    book?.description ??
    (home
      ? "Zakaria Louada is a fractional CTO in Casablanca, Morocco, and co-founder of PontLook. Explore his advisory work, AI projects and books for engineering teams."
      : "Explore Engineering Judgment and The AI-Native CTO by Zakaria Louada. Preview practical workflows for teams shipping software with AI and choose a digital edition.");
  const url = origin + route;
  const image =
    origin +
    (post
      ? "/" + post.image + ".webp"
      : book
        ? "/" + book.img + ".png"
        : "/zakaria-louada-orbit.jpg");
  const schema = page
    ? {
        "@type": page.type,
        name: title,
        headline: page.title,
        ...(post
          ? {
              articleSection: post.category,
              isBasedOn: origin + bookPath(post.book),
            }
          : {}),
        url,
        author,
        description,
        image,
      }
    : book
      ? bookData(book)
      : home
        ? {
            "@type": "ProfilePage",
            url,
            name: title,
            isPartOf: { "@id": website["@id"] },
            mainEntity: author,
            mentions: books.map(bookData),
          }
        : {
            "@type": "CollectionPage",
            url,
            name: title,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: books.map((item, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: bookData(item),
              })),
            },
          };
  return (
    <>
      <title>{title}</title>
      {home && <link rel="preload" as="image" href="/orbit.webp" />}
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta
        property="og:type"
        content={
          book
            ? "book"
            : home
              ? "profile"
              : post || page?.type === "Article"
                ? "article"
                : "website"
        }
      />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta
        property="og:image:width"
        content={post ? "1672" : book ? "1005" : "1200"}
      />
      <meta
        property="og:image:height"
        content={post ? "941" : book ? "566" : "630"}
      />
      <meta
        property="og:image:alt"
        content={
          post
            ? post.alt
            : book
              ? book.title + " by Zakaria Louada"
              : "Zakaria Louada, Fractional CTO and Economic Systems Strategist"
        }
      />
      {home && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            ...schema,
          }).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}

export function renderPages(template: string) {
  const routes = [
    "/",
    ...Object.keys(pagesByRoute),
    ...posts.map(postPath),
    "/e-books",
    ...books.map(bookPath),
  ];
  const pages: Record<string, string> = {};
  for (const route of routes) {
    const html = template
      .replace("<title>Zakaria Louada</title>", () =>
        renderToStaticMarkup(metadata(route)),
      )
      .replace(
        '<div id="root"></div>',
        () =>
          `<div id="root" data-route="${route}">${renderToString(<App pathname={route} />)}</div>`,
      );
    pages[route === "/" ? "index.html" : route.slice(1) + ".html"] = html;
  }
  pages["sitemap.xml"] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => `  <url><loc>${origin}${route}</loc></url>`).join("\n")}
</urlset>`;
  return pages;
}

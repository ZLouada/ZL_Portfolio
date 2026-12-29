export const socials = {
  X: "https://x.com/ZLouadaX",
  LinkedIn: "https://www.linkedin.com/in/zakaria-louada/",
  GitHub: "https://github.com/ZLouada",
  YouTube: "https://www.youtube.com/@ZLouada1",
};

export const pages = {
  "/experience": {
    title: "Experience",
    description:
      "Zakaria Louada’s work as co-founder and CTO of PontLook, a corporate training matchmaking agency serving the GCC.",
    component: "Experience",
    type: "WebPage",
  },
  "/case-studies": {
    title: "Case studies",
    description:
      "How PontLook helps companies in the GCC choose corporate training providers. See a worked example and download a training brief template.",
    component: "Cases",
    type: "Article",
  },
  "/resources": {
    title: "Resources",
    description:
      "Read Zakaria Louada’s blog and e-books on engineering leadership, explore the PontLook case study and download a training brief.",
    component: "Resources",
    type: "CollectionPage",
  },
  "/contact": {
    title: "Contact",
    description:
      "Contact Zakaria Louada in Casablanca about engineering leadership, PontLook, books or a new project.",
    component: "Contact",
    type: "ContactPage",
  },
} as const;
export function getPage(route: string) {
  return Object.prototype.hasOwnProperty.call(pages, route)
    ? pages[route as keyof typeof pages]
    : undefined;
}

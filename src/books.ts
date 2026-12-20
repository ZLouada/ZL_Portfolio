export const books = [
  {
    title: "Engineering Judgment",
    price: 20,
    img: "judgment",
    slug: "engineering-judgment",
    edition: "Practitioner",
    pages: 190,
    description:
      "How do you know when AI-written code is ready to ship? Follow a startup through 16 workflows, then practice with the labs and 101-file toolkit.",
    inside: [
      "Follow Relay, a fictional startup, as the team picks a priority, divides the work and decides what counts as evidence.",
      "Practice code review in the Decision Room using test cases and Python labs for evaluation and retrieval.",
      "Use the 101-file toolkit, including a local planning workspace, Notion templates and reusable agent skills.",
    ],
    preview: {
      title: "Would you ship this change?",
      situation:
        "An AI assistant fixed a sign-in bug. All the tests pass, but none of them reproduce the failure your customer reported.",
      prompt:
        "Before you approve the release, what evidence would change your mind?",
      answer:
        "Ask the reviewer to reproduce the customer’s exact steps on the old version. Run the same steps against the fix and save both results. If the old version passes too, the test hasn’t shown that the bug is fixed.",
    },
  },
  {
    title: "The AI-Native CTO",
    price: 0,
    img: "cto",
    slug: "ai-native-cto",
    edition: "Technical",
    pages: 120,
    description:
      "Decide what to delegate to AI, plan parallel tasks and rehearse a release. Includes worked examples, exercises and a seven-day guide.",
    inside: [
      "Try 16 workflows, each with a prompt, a worked example and an exercise with a suggested answer.",
      "Explore context budgets, retrieval, permissions and model evaluation through decisions at a fictional startup.",
      "Start with a 20-minute exercise in the Technical Kit, then follow the seven-day guide with your team.",
    ],
    preview: {
      title: "One reviewer, two deadlines",
      situation:
        "A customer can’t sign in. Your co-founder wants a dashboard by Friday. One engineer can review changes today.",
      prompt: "Which task would you give to AI, and which would you pause?",
      answer:
        "Reserve the reviewer for the sign-in fix. Ask AI to turn the bug report into a list of reproduction steps for the engineer to check. Pause the dashboard until someone can review it without delaying the customer.",
    },
  },
];

export type Book = (typeof books)[number];
export const bookPath = (book: Book) => "/e-books/" + book.slug;
export const gumroad = (book: Book) =>
  "https://7689923679734.gumroad.com/l/" + book.slug;
export const priceLabel = (book: Book) =>
  book.price ? "$" + book.price : "$0+";

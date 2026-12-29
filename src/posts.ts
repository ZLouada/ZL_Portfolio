import { books } from "./books";
import { engineeringPosts } from "./engineeringPosts";

const aiPosts = [
  {
    slug: "the-cost-of-parallel-work",
    title: "When parallel work makes you slower",
    category: "Engineering leadership",
    image: "parallel",
    alt: "Three greyhounds racing side by side on a blue track",
    page: 82,
    summary:
      "Parallel drafting saves 35 minutes in this example. One late change costs 45. Settle shared decisions first and measure the time until a reviewer can use the result.",
    description:
      "Three tasks take 180 minutes in sequence. Run them together and the first draft is ready in 90. How much time have you really saved?",
    sections: [
      [
        "Put the handoffs on the clock",
        "Suppose you’re building a new screen. Drawing it takes 90 minutes. Designing the tests takes 60. Writing the copy takes 30. You can give the three jobs to different people or AI assistants, and none of them needs to wait for a first draft.",
        "Before they start, though, someone has to describe the states of the screen and agree on what each button does. Budget 20 minutes for that. When the drafts arrive, allow another 35 to reconcile the branches. The work now takes 145 minutes. You saved 35 minutes, assuming both plans still need the same review.",
        "That’s elapsed time. If three people work at once, their combined hours can still go up.",
      ],
      [
        "Find the decision that can erase the saving",
        "Halfway through the work, the team changes the interface. Updating the screen and the tests in parallel takes 25 minutes. Pulling the pieces back together takes another 20. Your 35-minute saving has turned into a 10-minute delay.",
        "That comparison only holds if working in sequence would have avoided the change. If both plans would need revisions, count them on both sides.",
      ],
      [
        "Agree on one example before splitting up",
        "Imagine a client opens an expired invitation. Can they request a new link, or do they have to contact the sender? That decision changes the button, the copy and the test. Settle it together. Write down the expected screen, action and result in three lines.",
        "Then give each file one owner. If two assistants need the same file, ask one to review the other’s work without editing it. Time the next run from the first planning conversation to the point a reviewer can use the result. That’s the number to compare.",
      ],
    ],
  },
  {
    slug: "diagnose-wrong-ai-answers",
    title: "Why did the AI give the wrong answer?",
    category: "AI systems",
    image: "search",
    alt: "A magnifying glass picks out one blue folder among rows of paper files",
    page: 34,
    summary:
      "Check whether the assistant received the right evidence. Score retrieval and answer quality separately, then test whether the assistant admits when a source is missing.",
    description:
      "An assistant says a client can open a proof without signing in. The policy requires a login. Before changing the prompt, check which policy the assistant actually saw.",
    sections: [
      [
        "Recover the evidence",
        "In the book’s example, the source that settles the question is a document called D07. The first thing I want to see is the passage the assistant received at the time. Searching for D07 myself today tells me very little about what happened then.",
        "Keep a sanitized record of the question, the permitted sources, their versions and the passages returned. Leave out personal details. Now you can separate two failures that look identical in the chat window.",
      ],
      [
        "Give search and writing separate scores",
        "Start with twelve questions. For each one, identify the passage that should settle it. Look at the first three results the user is allowed to see. In this example, nine questions return the right passage. Search found the evidence 75% of the time.",
        "For the three misses, check whether the relevant version was indexed, whether the search terms matched and whether the user had permission to read it. If they lacked permission, the assistant should acknowledge that limit.",
        "Now read the nine answers where the evidence was available. Seven follow the passage. That’s roughly 78% on that subset. Across the entire exercise, just seven of twelve answers were both correct and supported. A lucky guess earns no credit when a source is required.",
      ],
      [
        "Ask a question the system can’t answer",
        "Add a question whose answer is missing from every permitted document. A useful assistant will say what it couldn’t establish. Open any citation it provides and check whether the passage really supports the claim.",
        "Keep these examples for debugging. Compare the next version on a separate set of questions so you can tell whether it learned anything beyond the twelve examples you kept showing it.",
      ],
    ],
  },
  {
    slug: "activation-rate",
    title: "The activation rate that hid twelve customers",
    category: "Product metrics",
    image: "activation",
    alt: "People casting long shadows across a plaza, some inside a blue circle and others outside",
    page: 7,
    summary:
      "Five approvals mean 25% activation across twenty new workspaces. Counting only the eight that opened an invitation hides the biggest drop in the funnel.",
    description:
      "One team reports 62.5% activation. Another reports 25%. They’re looking at the same five approvals. The difference is who made it into the calculation.",
    sections: [
      [
        "Follow the same twenty workspaces",
        "Relay, the fictional startup in my book, helps agencies get client approval on a proof. Last month, twenty new workspaces were eligible. Twelve sent an invitation. A client opened eight of those invitations. Five workspaces received approval within seven days.",
        "If you start counting at the moment a client opens the invitation, five approvals out of eight gives you 62.5%. That tells you how often an open led to approval. It also drops twelve workspaces from view.",
        "If the question is how often a new workspace reaches its first approval, all twenty belong in the calculation. Five out of twenty gives you 25%.",
      ],
      [
        "Count the losses before choosing a fix",
        "Eight workspaces never sent an invitation. Four sent one that nobody opened. Three reached an open without approval. A team focused on the approval screen would be working on the smallest of those three groups.",
        "The biggest group deserves investigation, but a directly observed failure can still be the right first job. Relay has seen a sign-in failure and has a demo coming up. Give that investigation one day, then come back to the eight non-senders.",
      ],
      [
        "Write a definition someone else can reproduce",
        "Count each eligible workspace once. Exclude internal tests. Give every workspace its full seven days before including it in the result. Put the two counts beside the percentage whenever you share it.",
        "In a group of twenty, a single extra approval moves the rate by five percentage points. Ask what changed for that customer before claiming a trend.",
      ],
    ],
  },
  {
    slug: "rollback-before-launch",
    title: "What a rollback can’t undo",
    category: "Release engineering",
    image: "rollback",
    alt: "A person suspended under a blue parachute above black-and-white clouds",
    page: 91,
    summary:
      "Before launch, test what happens to existing records and sent links after a rollback. Assign a verifier and agree on which warning signs should pause the rollout.",
    description:
      "You can switch off a feature in seconds. An email may already be in someone’s inbox, and yesterday’s code may have to read records written today.",
    sections: [
      [
        "Look for what survives the switch",
        "Before launch, list the effects that will remain after you turn the feature off. Take a change to an invitation flow. A customer might have a new link in their inbox, a pending invitation in the database and a browser tab open on the old screen.",
        "Walk through that sequence with a safe copy of the data. Try the previous application version against a record the new one wrote. Follow the link. If the old version can’t interpret the new state, decide how to recover those records or narrow the release.",
      ],
      [
        "Write the recovery instructions while it’s quiet",
        "Make a short card that names the release version, the person who can restore the previous behavior and a second person who can verify it. Identify the exact control to use and what the verifier should observe after the change.",
        "Include the next move if the control fails. Date the last rehearsal and keep the card somewhere the team can reach even when the application is down. Leave credentials in the approved secret store.",
        "Hand the card to a teammate and watch them rehearse. Wherever they stop to ask you a question, add the missing detail.",
      ],
      [
        "Decide what would stop the rollout",
        "Here’s the exercise I give readers. Ten internal users try the recovery journey. Nine finish normally. One reports seeing another agency’s title for an instant. Nobody can reproduce it yet. Do you invite the next group?",
        "Hold the rollout. Preserve the report privately and involve the person responsible for security. Establish who could have seen what, then follow the incident plan. You can pause expansion while you investigate without declaring that a disclosure occurred.",
      ],
    ],
  },
];
function postsFrom(
  entries: typeof aiPosts | typeof engineeringPosts,
  slug: string,
) {
  const book = books.find((item) => item.slug === slug);
  if (!book) throw new Error("Missing source book " + slug);
  return entries.map((post) => ({ ...post, book }));
}

export const posts = [
  ...postsFrom(engineeringPosts, "engineering-judgment"),
  ...postsFrom(aiPosts, "ai-native-cto"),
];
export type Post = (typeof posts)[number];
export const postPath = (post: Post) => "/blog/" + post.slug;

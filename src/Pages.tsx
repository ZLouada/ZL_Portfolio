import { Burst } from "./Hero";
import { PostGrid } from "./Journal";
import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { books, bookPath } from "./books";

import { socials, type pages } from "./pagesConfig";
function Ribbon() {
  return (
    <svg viewBox="0 0 480 320" aria-hidden="true">
      {Array.from({ length: 42 }, (_, i) => (
        <path
          key={i}
          d={`M-10 ${50 + i * 5.4} C170 ${-130 + i * 8},310 ${450 - i * 8},490 ${270 - i * 5.4}`}
        />
      ))}
    </svg>
  );
}

const roles = [
  {
    company: "PontLook",
    title: "Co-founder & CTO",
    dates: "2026 – Present",
    description:
      "PontLook is a corporate training matchmaking agency. We help companies across the Gulf Cooperation Council (GCC) find training providers whose expertise fits their teams.",
    role: "I co-founded PontLook and led the platform from its first design through launch. Today I lead development and set priorities with my co-founders. My focus is helping employers explain what their teams need so we can recommend the right training partner.",
    study: "/case-studies",
  },
];

function Experience() {
  return (
    <>
      {roles.map((role) => (
        <div className="venture position" key={role.company}>
          <div className="brand-panel">
            <img
              width="850"
              height="850"
              src="/pontlook.webp"
              alt="PontLook logo"
            />
          </div>
          <div>
            <div className="mono">
              {role.dates} · {role.title}
            </div>
            <h2>{role.company}</h2>
            <p>{role.description}</p>
            <p>{role.role}</p>
            <a className="cta" href={role.study}>
              Read the case study <ArrowRight size={18} />
            </a>
          </div>
        </div>
      ))}
    </>
  );
}

const steps = [
  [
    "Define the outcome",
    "Start with a task people should be able to perform after training. Record the team’s current skill level, working language, location and schedule. These constraints narrow the search before anyone writes a proposal.",
  ],
  [
    "Look for relevant experience",
    "Ask who will actually teach the course. Review that trainer’s credentials, check claimed accreditations and ask for an example of work with a similar team. A company brochure tells you little about the instructor in the room.",
  ],
  [
    "Compare the same evidence",
    "Give each provider the same short brief. Ask for a sample exercise, a delivery plan and a way to measure the result. Compare the proposals against the original task before discussing price.",
  ],
  [
    "Make the introduction",
    "PontLook introduces suitable providers. The company makes the final selection and contracts directly with its chosen provider. That provider designs and delivers the training.",
  ],
];

function Cases() {
  return (
    <>
      <div className="venture position">
        <div>
          <div className="mono">01 / PontLook · Corporate training</div>
          <h2>
            Choosing a training partner<em>.</em>
          </h2>
          <p>
            An HR team asks for leadership training. One provider proposes a
            keynote. Another suggests six weeks of coaching. How can the team
            compare them when nobody has agreed on what managers should do
            differently?
          </p>
        </div>
        <Ribbon />
      </div>
      <div className="chapter">
        <h2>How PontLook works</h2>
        <div>
          <p>
            We built PontLook as a corporate training matchmaking agency for
            companies across the GCC. We clarify the brief, search for providers
            and review their fit before making introductions.
          </p>
          <p>
            Companies use the matching service free of charge. Providers pay
            PontLook only when a deal closes. That makes it especially important
            to show buyers the evidence behind a recommendation and leave the
            decision in their hands.
          </p>
        </div>
      </div>
      <div className="sample">
        <div className="mono">Illustrative brief · First-time managers</div>
        <h2>Make the goal observable.</h2>
        <p>Instead of asking for “better leadership,” try this brief.</p>
        <p>
          <strong>
            “Twelve new supervisors in Riyadh need to conduct a feedback
            conversation in Arabic, agree on one action and set a follow-up
            date. Please show how you would teach and assess that skill in a
            half-day workshop.”
          </strong>
        </p>
        <p>
          Now the team can ask each trainer to demonstrate a role-play and share
          the criteria they use to score it. A generic slide deck leaves that
          question unanswered.
        </p>
      </div>
      <div className="chapter">
        <h2>Four steps to a shortlist</h2>
        <div>
          {steps.map(([title, body], i) => (
            <div className="step" key={title}>
              <h3>
                <em className="mono">0{i + 1}</em> {title}
              </h3>
              <p>{body}</p>
            </div>
          ))}
          <a className="cta" href="/training-brief.txt" download>
            Download the brief template <Download size={18} />
          </a>
        </div>
      </div>
    </>
  );
}
const resources = [
  {
    type: "Template · TXT",
    title: "Corporate training brief",
    href: "/training-brief.txt",
    download: true,
  },
  {
    type: "Case study",
    title: "Choosing a training partner",
    href: "/case-studies",
    download: false,
  },
  ...books.map((book) => ({
    type: "E-book · " + book.pages + " pages",
    title: book.title,
    href: bookPath(book),
    download: false,
  })),
];
function Resources() {
  return (
    <>
      <h2 id="blog">
        Blog<em>.</em>
      </h2>
      <PostGrid />
      <h2 className="library-title">
        Library<em>.</em>
      </h2>
      <div className="library">
        {resources.map((item) => (
          <a href={item.href} key={item.href} download={item.download}>
            <em className="mono">{item.type}</em>
            <h2>{item.title}</h2>
            <span className="circle">
              {item.download ? <Download /> : <ArrowUpRight />}
            </span>
          </a>
        ))}
      </div>
    </>
  );
}

// Public FormSubmit routing ID. The recipient address stays with the provider.
const formId = "4d1f26c72388fc26d12bc939d14e3f6d";
function Contact() {
  const [status, setStatus] = useState<"ready" | "sending" | "sent" | "error">(
    "ready",
  );
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const result = await fetch("https://formsubmit.co/ajax/" + formId, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(20000),
      });
      if (!result.ok || String((await result.json()).success) !== "true")
        throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }
  return (
    <div className="reach">
      <div>
        <div className="mono">Casablanca · Morocco</div>
        <h2>
          Let’s talk<em>.</em>
        </h2>
        <p>
          Have a project in mind, a question about a book or an idea for
          PontLook? Tell me what you’re working on.
        </p>
        <a href={socials.LinkedIn}>
          Connect on LinkedIn <ArrowUpRight size={18} />
        </a>
      </div>

      <form
        method="post"
        action={"https://formsubmit.co/" + formId}
        onSubmit={submit}
      >
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            pattern=".*\S.*"
            maxLength={100}
          />
        </label>
        <label>
          Your email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
        <input
          type="text"
          hidden
          name="_honey"
          tabIndex={-1}
          autoComplete="off"
        />
        <label>
          Message
          <textarea
            name="message"
            required
            rows={5}
            maxLength={5000}
            onChange={(e) =>
              e.target.setCustomValidity(
                e.target.value.trim() ? "" : "Please enter a message.",
              )
            }
          />
        </label>
        <button className="cta" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
          <ArrowRight size={18} />
        </button>
        <p role="status">
          {status === "sent"
            ? "Thanks, your message was sent."
            : status === "error"
              ? "We couldn’t confirm delivery. Your message is still here. Please try again or contact me on LinkedIn."
              : ""}
        </p>
        <input
          type="hidden"
          name="_subject"
          value="New message from Zakaria Louada’s portfolio"
        />
        <small>
          FormSubmit forwards your name, email and message so I can reply.
        </small>
      </form>
    </div>
  );
}
export function PortfolioPage({
  page,
}: {
  page: (typeof pages)[keyof typeof pages];
}) {
  const Content = { Experience, Cases, Resources, Contact }[page.component];
  return (
    <main className="editorial">
      <div className="page-title">
        <h1>{page.title}</h1>
        <Burst />
      </div>
      <Content />
    </main>
  );
}

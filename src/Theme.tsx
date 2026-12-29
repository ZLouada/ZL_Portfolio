import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

const key = "zl-theme";

export function useTheme() {
  const [dark, setDark] = useState(false);

  function apply(amoled: boolean) {
    const root = document.documentElement;
    root.dataset.theme = amoled ? "amoled" : "light";
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", amoled ? "#000000" : "#ffffff");
    setDark(amoled);
  }

  useEffect(() => {
    // The head script has already applied the saved palette before first paint.
    setDark(document.documentElement.dataset.theme === "amoled");
    const sync = (event: StorageEvent) => {
      if (event.key === key || event.key === null)
        apply(event.newValue === "amoled");
    };
    function restore(event: PageTransitionEvent) {
      if (!event.persisted) return;
      try {
        apply(localStorage.getItem(key) === "amoled");
      } catch {
        /* Storage is optional. */
      }
    }
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", restore);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", restore);
    };
  }, []);

  function change(button: HTMLButtonElement) {
    const root = document.documentElement;
    const next = root.dataset.theme !== "amoled";
    try {
      localStorage.setItem(key, next ? "amoled" : "light");
    } catch {
      /* Keep the in-page switch functional. */
    }
    if (
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      button.closest(".paused")
    ) {
      apply(next);
      return;
    }
    const { x, y, width, height } = button.getBoundingClientRect();
    root.style.setProperty("--reveal-x", x + width / 2 + "px");
    root.style.setProperty("--reveal-y", y + height / 2 + "px");
    root.classList.add("changing-theme");
    const transition = document.startViewTransition(() =>
      flushSync(() => apply(next)),
    );
    transition.finished.finally(() => root.classList.remove("changing-theme"));
  }

  const control = (
    <button
      className="theme-switch"
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="AMOLED dark mode"
      title={dark ? "Switch to light mode" : "Switch to AMOLED dark mode"}
      onClick={(event) => change(event.currentTarget)}
    >
      <Moon aria-hidden="true" />
      <Sun aria-hidden="true" />
    </button>
  );
  return { dark, control };
}

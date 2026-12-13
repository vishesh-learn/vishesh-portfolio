import { A, useLocation } from "@solidjs/router";
import { For } from "solid-js";
import data from "../lib/data";
import { scrollToSection } from "../lib/scroll";

const LINKS = [
  ["work", "Work"],
  ["skills", "Skills"],
  ["experience", "Experience"],
] as const;

export default function Nav() {
  const location = useLocation();

  // On the home page, scroll in place. Elsewhere, the router goes home and Home scrolls.
  const go = (id: string) => (e: MouseEvent) => {
    if (location.pathname === "/") {
      e.preventDefault();
      scrollToSection(id);
    }
  };

  return (
    <header class="wrap nav">
      <A
        href="/"
        class="nav__logo"
        onClick={(e) => {
          if (location.pathname === "/") {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
      >
        {data.name.firstName.toUpperCase()}
      </A>
      <nav class="nav__links" aria-label="Main">
        <For each={LINKS}>
          {([id, label]) => (
            <A href={`/?s=${id}`} onClick={go(id)}>
              {label}
            </A>
          )}
        </For>
        
      </nav>
      <A href="/?s=contact" class="btn" onClick={go("contact")}>
          Say hello
        </A>
    </header>
  );
}

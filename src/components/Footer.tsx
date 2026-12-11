import { For } from "solid-js";
import data, { fullName, href } from "../lib/data";

export default function Footer() {
  return (
    <footer class="footer">
      <div class="wrap footer__inner">
        <span>{fullName}</span>
        <span class="footer__links">
          <For each={data.links}>
            {(l) => (
              <a href={href(l.value)} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            )}
          </For>
        </span>
      </div>
    </footer>
  );
}

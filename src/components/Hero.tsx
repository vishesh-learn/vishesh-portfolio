import { For } from "solid-js";
import data from "../lib/data";

export default function Hero() {
  const [first, ...rest] = data.hero.headline;
  return (
    <section class="wrap hero">
      <h1 class="hero__title">
        {first}
        <br />
        <span class="hero__hl">{rest.join(" ")}</span>
      </h1>
      <p class="hero__sub">{data.hero.subline}</p>
      <div class="hero__stats">
        <For each={data.hero.stats}>
          {(s) => (
            <div class="stat">
              <div class="stat__value">{s.value}</div>
              <div class="stat__label">{s.label}</div>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}

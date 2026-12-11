import { A } from "@solidjs/router";
import { For, Show } from "solid-js";
import { asset, type ProjectView } from "../lib/data";
import Chip from "./Chip";

export default function ProjectCard(props: { project: ProjectView }) {
  const p = () => props.project;
  return (
    <A class="card" href={`/projects/${p().slug}`}>
      <Show when={p().screenshot}>
        {(src) => <img class="card__img" src={asset(src())} alt="" loading="lazy" />}
      </Show>
      <div class={`card__cover card__cover--${p().cover}`}>{p().name}</div>
      <div class="card__body">
        <Show when={p().tagline}>
          <div class="card__tag">{p().tagline}</div>
        </Show>
        <div class="card__chips">
          <For each={p().highlights}>{(h) => <Chip>{h}</Chip>}</For>
        </div>
      </div>
    </A>
  );
}

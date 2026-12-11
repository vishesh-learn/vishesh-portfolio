import { For, createSignal, createUniqueId } from "solid-js";
import data, { asset } from "../lib/data";
import type { Role } from "../types";
import Chip from "./Chip";

function RoleCard(props: { role: Role; tone: "pink" | "blue" }) {
  const [open, setOpen] = createSignal(false);
  const listId = createUniqueId();
  return (
    <article class="box role">
      <Chip tone={props.tone}>
        {props.role.dates.from} – {props.role.dates.to}
      </Chip>
      <h3 class="role__title">{props.role.jobTitle}</h3>
      <p class="role__org">
        {props.role.companyName} · {props.role.jobLocation}
      </p>
      <button
        type="button"
        class="more"
        aria-expanded={open()}
        aria-controls={listId}
        onClick={() => setOpen(!open())}
      >
        {open() ? "Hide details" : "Show details"}
      </button>
      <ul id={listId} class="role__list" hidden={!open()}>
        <For each={props.role.description}>{(point) => <li>{point}</li>}</For>
      </ul>
    </article>
  );
}

export default function Experience() {
  return (
    <section id="experience" class="wrap section">
      <h2>Experience</h2>
      <div class="roles">
        <For each={data.workHistory}>
          {(role, i) => <RoleCard role={role} tone={i() % 2 ? "blue" : "pink"} />}
        </For>
      </div>
      <a class="btn roles__resume" href={asset(data.resume)} download="Vishesh-Vishwakarma-Resume.pdf">
        Download resume (PDF)
      </a>
    </section>
  );
}

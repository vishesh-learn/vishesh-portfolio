import { For } from "solid-js";
import { projects } from "../lib/data";
import ProjectCard from "./ProjectCard";

export default function Work() {
  return (
    <section id="work" class="wrap section">
      <h2>Selected work</h2>
      <div class="cards">
        <For each={projects}>{(p) => <ProjectCard project={p} />}</For>
      </div>
    </section>
  );
}

import { For } from "solid-js";
import data from "../lib/data";
import Chip from "./Chip";

export default function Skills() {
  return (
    <section id="skills" class="band">
      <div class="wrap section">
        <h2>Skills</h2>
        <For each={data.skills}>
          {(group) => (
            <div class="skills__row">
              <h3 class="skills__label">{group.category}</h3>
              <div class="skills__chips">
                <For each={group.items.flat()}>{(item) => <Chip>{item}</Chip>}</For>
              </div>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}

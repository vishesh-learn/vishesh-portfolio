import { A, useParams } from "@solidjs/router";
import { For, Show, createEffect, createMemo } from "solid-js";
import Chip from "../components/Chip";
import { asset, findProject, fullName, href } from "../lib/data";
import NotFound from "./NotFound";

export default function ProjectPage() {
  const params = useParams<{ slug: string }>();
  const found = createMemo(() => findProject(params.slug));

  createEffect(() => {
    const f = found();
    document.title = f ? `${f.project.name} · ${fullName}` : `Page not found · ${fullName}`;
  });

  return (
    <Show when={found()} fallback={<NotFound />}>
      {(f) => {
        const p = () => f().project;
        const next = () => f().next;
        return (
          <>
            <section class="wrap project">
              <A href="/?s=work" class="back">
                ← All projects
              </A>

              <div class={`pcover pcover--${p().cover}`}>
                <Show when={p().tagline}>
                  <div class="pcover__tag">{p().tagline}</div>
                </Show>
                <h1 class="pcover__title">{p().name}</h1>
              </div>

              <Show when={p().screenshot}>
                {(src) => <img class="project__shot" src={asset(src())} alt={`${p().name} screenshot`} />}
              </Show>

              <div class="project__grid">
                <p class="project__text">{p().description}</p>
                <div>
                  <h2 class="project__h">Built with</h2>
                  <div class="project__chips">
                    <For each={p().used}>{(u) => <Chip>{u}</Chip>}</For>
                  </div>
                  <Show when={p().links.length}>
                    <h2 class="project__h project__h--links">Links</h2>
                    <div class="project__links">
                      <For each={p().links}>
                        {(l, i) => (
                          <a
                            class={i() === 0 ? "btn" : "btn btn--light"}
                            href={href(l.value)}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {l.label} ↗
                          </a>
                        )}
                      </For>
                    </div>
                  </Show>
                </div>
              </div>
            </section>

            <section class="next">
              <div class="wrap next__inner">
                <div>
                  <div class="next__label">Next project</div>
                  <div class="next__name">{next().name}</div>
                </div>
                <A class="btn" href={`/projects/${next().slug}`}>
                  View project →
                </A>
              </div>
            </section>
          </>
        );
      }}
    </Show>
  );
}

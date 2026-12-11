import raw from "../data.json";
import type { CoverColor, Portfolio, Project } from "../types";

const data = raw as Portfolio;
export default data;

export const fullName = `${data.name.firstName} ${data.name.lastName}`;

export interface ProjectView extends Project {
  slug: string;
  name: string;
  tagline: string;
  highlights: string[];
  cover: CoverColor;
}

const COVERS: CoverColor[] = ["pink", "blue", "white", "black"];

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Projects in the exact order they appear in data.json. */
export const projects: ProjectView[] = data.projects.map((p, i) => {
  const [head, ...rest] = p.title.split(" - ");
  const name = p.name ?? head;
  return {
    ...p,
    name,
    slug: p.slug ?? slugify(name),
    tagline: p.tagline ?? rest.join(" - "),
    highlights: p.highlights ?? p.used.slice(0, 2),
    cover: p.cover ?? COVERS[i % COVERS.length],
  };
});

export function findProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return undefined;
  return { project: projects[i], next: projects[(i + 1) % projects.length] };
}

/** Adds https:// to bare domains such as "github.com/me". */
export const href = (value: string) =>
  /^(https?:|mailto:|tel:)/.test(value) ? value : `https://${value}`;

/** Resolves a file in /public, whatever the base path is. */
export const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

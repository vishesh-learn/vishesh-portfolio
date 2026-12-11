import type { ParentProps } from "solid-js";

export default function Chip(props: ParentProps<{ tone?: "pink" | "blue" }>) {
  return <span class={props.tone ? `chip chip--${props.tone}` : "chip"}>{props.children}</span>;
}

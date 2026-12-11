import { useSearchParams } from "@solidjs/router";
import { onMount } from "solid-js";
import Contact from "../components/Contact";
import Experience from "../components/Experience";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Work from "../components/Work";
import data, { fullName } from "../lib/data";
import { scrollToSection } from "../lib/scroll";

export default function Home() {
  const [params] = useSearchParams();

  onMount(() => {
    document.title = `${fullName} — ${data.role}`;
    // Arriving from another page via /?s=work, /?s=contact, and so on.
    const target = params.s;
    if (typeof target === "string") requestAnimationFrame(() => scrollToSection(target));
  });

  return (
    <>
      <Hero />
      <Work />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}

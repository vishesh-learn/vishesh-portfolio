import { useLocation } from "@solidjs/router";
import { createEffect, on, type ParentProps } from "solid-js";
import Footer from "./Footer";
import Nav from "./Nav";

export default function Layout(props: ParentProps) {
  const location = useLocation();
  createEffect(
    on(
      () => location.pathname,
      () => window.scrollTo({ top: 0, behavior: "instant" }),
      { defer: true },
    ),
  );
  return (
    <>
      <Nav />
      <main>{props.children}</main>
      <Footer />
    </>
  );
}

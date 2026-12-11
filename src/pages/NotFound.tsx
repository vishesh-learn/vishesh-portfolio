import { A } from "@solidjs/router";

export default function NotFound() {
  return (
    <section class="wrap section">
      <h1 class="notfound__title">Page not found</h1>
      <p class="notfound__text">That link doesn't lead anywhere. Head back to the home page.</p>
      <A class="btn" href="/">
        Back home
      </A>
    </section>
  );
}

import { For } from "solid-js";
import data, { href } from "../lib/data";
import { buildMailto } from "../lib/mailto";

export default function Contact() {
  const { email, phone, address } = data.contact;

  return (
    <section id="contact" class="contact">
      <div class="wrap section">
        <div class="contact__grid">
          <div>
            <h2 class="contact__title">Say hello.</h2>
            <address class="contact__details">
              <div>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
              <div>
                <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
              </div>
              <div>{address}</div>
            </address>
            <div class="contact__social">
              <For each={data.links}>
                {(l, i) => (
                  <a
                    class={i() === 0 ? "btn" : "btn btn--light"}
                    href={href(l.value)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {l.label}
                  </a>
                )}
              </For>
            </div>
          </div>

          <form
            class="box form"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const get = (k: string) => String(f.get(k) ?? "").trim();
              window.location.href = buildMailto(email, {
                name: get("name"),
                email: get("email"),
                subject: get("subject"),
                message: get("message"),
              });
            }}
          >
            <label>
              Name
              <input class="input" name="name" type="text" autocomplete="name" required />
            </label>
            <label>
              Email
              <input class="input" name="email" type="email" autocomplete="email" required />
            </label>
            <label>
              Subject
              <input class="input" name="subject" type="text" required />
            </label>
            <label>
              Message
              <textarea class="input" name="message" rows="5" maxLength={1500} required />
            </label>
            <button class="btn form__send" type="submit">
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

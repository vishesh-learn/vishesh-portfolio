export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/** Builds a mailto: link that opens the visitor's email app with the message filled in. */
export function buildMailto(to: string, m: ContactMessage): string {
  const body = `${m.message}\n\n— ${m.name} (${m.email})`;
  const query = new URLSearchParams({ subject: m.subject, body });
  // URLSearchParams writes spaces as "+", which mail clients show literally.
  return `mailto:${to}?${query.toString().replace(/\+/g, "%20")}`;
}

/**
 * Turning a typed message into a link that carries it. The site is static —
 * there is no server to post a form to — so the visitor's own WhatsApp or
 * mail app does the sending, with everything already filled in.
 */
export interface Draft {
  name: string;
  message: string;
}

export const MESSAGE_MAX = 1200;

export function composeText({ name, message }: Draft): string {
  const from = name.trim();
  const body = message.trim();
  return from ? `${body}\n\n— ${from}` : body;
}

export function whatsappLink(url: string, draft: Draft): string {
  return `${url}?text=${encodeURIComponent(composeText(draft))}`;
}

export function mailLink(mailto: string, draft: Draft): string {
  const from = draft.name.trim();
  const subject = from ? `Hello from ${from}` : 'Hello from your portfolio';
  return `${mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composeText(draft))}`;
}

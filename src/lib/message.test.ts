import { describe, expect, it } from 'vitest';
import { composeText, mailLink, whatsappLink } from './message';

describe('message links', () => {
  const draft = { name: ' Asha ', message: 'Hi & hello?\nSecond line ' };

  it('signs the message when there is a name', () => {
    expect(composeText(draft)).toBe('Hi & hello?\nSecond line\n\n— Asha');
    expect(composeText({ name: '', message: 'Hi' })).toBe('Hi');
  });

  it('survives the trip through a URL', () => {
    const chat = new URL(whatsappLink('https://wa.me/911234567890', draft));
    expect(chat.searchParams.get('text')).toBe(composeText(draft));
    const mail = mailLink('mailto:a@b.c', draft);
    // mail clients do not turn "+" back into a space
    expect(mail).not.toContain('+');
    expect(new URL(mail).searchParams.get('subject')).toBe('Hello from Asha');
    expect(new URL(mail).searchParams.get('body')).toBe(composeText(draft));
  });
});

import { POST_CATEGORIES } from './lib/posts.js';

export { POST_CATEGORIES };

/**
 * Buttondown username, without the @ and without the URL.
 * Leave this empty and set PUBLIC_BUTTONDOWN_USERNAME at build time instead.
 * The site is static, so the value is written into the HTML by `npm run build`.
 */
const BUTTONDOWN_USERNAME = '';

const env = import.meta.env as ImportMetaEnv & {
  PUBLIC_BUTTONDOWN_USERNAME?: string;
};

const raw = String(env.PUBLIC_BUTTONDOWN_USERNAME ?? BUTTONDOWN_USERNAME).trim();

// A handle, not a URL. Anything else is treated as "not configured".
export const buttondownUsername = /^[A-Za-z0-9_-]+$/.test(raw) ? raw : '';

export const buttondownAction = buttondownUsername
  ? `https://buttondown.com/api/emails/embed-subscribe/${buttondownUsername}`
  : '';

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Extract a username from a profile URL or handle.
 * Examples:
 *  - https://github.com/johndoe -> johndoe
 *  - @johndoe -> johndoe
 *  - johndoe -> johndoe
 */
export function extractProfileUsername(value?: string) {
  if (!value) return '';
  const v = value.trim();
  if (!v) return '';
  // strip trailing slashes
  const stripped = v.replace(/\/+$/g, '');
  // if looks like a URL, parse pathname
  try {
    if (/^https?:\/\//i.test(stripped)) {
      const u = new URL(stripped);
      const parts = u.pathname.split('/').filter(Boolean);
      return parts.length ? parts[parts.length - 1] : u.hostname;
    }
  } catch (e) {
    // fallthrough
  }
  // remove leading @ if present
  return stripped.replace(/^@+/, '');
}

export function normalizeProfileUrl(value?: string, provider?: 'github' | 'linkedin') {
  if (!value) return '';
  const v = value.trim();
  if (!v) return '';
  if (/^https?:\/\//i.test(v)) return v;
  const username = v.replace(/^@+/, '').replace(/\/$/, '');
  if (provider === 'github') return `https://github.com/${username}`;
  if (provider === 'linkedin') return `https://www.linkedin.com/in/${username}`;
  // fallback: if it contains a dot assume it's a hostname, otherwise try github
  if (username.indexOf('.') !== -1) return `https://${username}`;
  return `https://${username}`;
}

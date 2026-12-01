import fs from 'node:fs';
import path from 'node:path';

// Shared by the content schema, the validator, and the OG card renderer.
// Plain JS so Node scripts can import it without a TypeScript loader.
export const POSTS_DIR = path.join(process.cwd(), 'src', 'content', 'posts');

export const POST_CATEGORIES = ['AI News', 'Agent Use Cases', 'Grok Bot Picks', 'Editorial'];

export function categorySlug(category) {
  return String(category)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const longDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatPostDate(value) {
  const date = value instanceof Date ? value : new Date(`${value}T12:00:00Z`);
  return longDate.format(date);
}

function unquote(value) {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

function coerce(value) {
  if (value === 'true') return true;
  if (value === 'false') return false;
  return value;
}

// Enough YAML for the post frontmatter we actually publish: scalars and
// one level of lists. Descriptions stay on a single quoted line.
export function parseFrontmatter(raw) {
  const match = String(raw).match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const data = {};
  let currentKey = null;
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && currentKey) {
      if (!Array.isArray(data[currentKey])) data[currentKey] = [];
      data[currentKey].push(unquote(item[1].trim()));
      continue;
    }
    const kv = line.match(/^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/);
    if (!kv) continue;
    currentKey = kv[1];
    const value = kv[2].trim();
    if (value === '' || value === '[]') {
      data[currentKey] = [];
      continue;
    }
    if (value === 'null' || value === '~') {
      data[currentKey] = null;
      continue;
    }
    data[currentKey] = coerce(unquote(value));
  }
  return data;
}

export function loadPostFiles() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => {
      const slug = file.slice(0, -3);
      const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8');
      const data = parseFrontmatter(raw);
      const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
      return { file, slug, data, body };
    });
}

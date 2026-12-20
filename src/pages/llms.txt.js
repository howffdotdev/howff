import { loadPublishedPosts } from '../lib/stories.js';
import {
  loadEntries,
  categoryCounts,
  CATEGORY_LABEL,
  CATEGORY_BLURB,
} from '../lib/entries.js';
import { loadPopularity } from '../lib/signals.js';

const NOTABLE_BOTS = 12;

function href(site, path) {
  return new URL(path, site).href;
}

function clean(value) {
  return String(value ?? '')
    .replace(/\s+/g, ' ')
    .replace(/\s*—\s*/g, ', ')
    .trim();
}

function escapeLinkText(value) {
  return clean(value).replace(/\[/g, '\\[').replace(/\]/g, '\\]');
}

function item(title, url, note) {
  const line = `- [${escapeLinkText(title)}](${url})`;
  return note ? `${line}: ${clean(note)}` : line;
}

function section(heading, summary, items) {
  const block = [`## ${heading}`];
  if (summary) block.push('', summary);
  if (items.length) block.push('', ...items);
  return block.join('\n');
}

export async function GET(context) {
  const site = context.site ?? new URL('https://howff.dev');
  const posts = await loadPublishedPosts();
  const entries = loadEntries();
  const bySlug = new Map(entries.map((entry) => [entry.slug, entry]));
  const total = entries.length.toLocaleString('en-GB');
  const categories = categoryCounts(entries);
  const notable = loadPopularity()
    .bots.filter((bot) => bySlug.has(bot.slug) && bot.score > 0)
    .slice(0, NOTABLE_BOTS)
    .map((bot) => bySlug.get(bot.slug));

  const body = [
    '# Howff',
    '',
    `> Howff (how + f) is an independent publication and open shelf of Grok Bots. It covers AI news, practical agent use cases, and Grok Bot setups worth copying. The shelf holds ${total} templates, ranked by public sharing, with instructions you can read before you add a bot.`,
    '',
    'Stories live on the front page. The shelf, search, and categories live at /templates. Every bot keeps its own page at /<slug>. Howff is not affiliated with xAI.',
    '',
    section('Site', 'The pages that explain the publication and the shelf.', [
      item('Home', href(site, '/'), 'Latest stories, featured Grok Bots, and the newsletter.'),
      item('Stories', href(site, '/posts'), 'Index of every Howff story.'),
      item(
        'Templates',
        href(site, '/templates'),
        'Search, ranking, categories, and tips for the Grok Bot shelf.',
      ),
      item(
        'All bots',
        href(site, '/all'),
        `Full directory of ${total} Grok Bots, filterable by category, tool, or tag.`,
      ),
      item('About', href(site, '/about'), 'What a howff is, and why this site exists.'),
      item('Submit', href(site, '/submit'), 'Draft the files for a Grok Bot and open a pull request.'),
      item('Contribute', href(site, '/contribute'), 'How to add a bot to the open repo.'),
      item('Stats', href(site, '/stats'), 'How Howff ranks bots, and what is on the shelf.'),
      item('RSS', href(site, '/rss.xml'), 'Feed of new stories.'),
    ]),
    '',
    section(
      'Stories',
      'Editorial posts, newest first. Each piece is a full article at the linked URL.',
      posts.map((post) =>
        item(
          post.data.title,
          href(site, `/posts/${post.id}`),
          `${post.data.category}. ${post.data.description}`,
        ),
      ),
    ),
    '',
    section(
      'Bot categories',
      'Browse the shelf by category. Individual bot pages live at /<slug> and are listed in the sitemap.',
      categories.map(([category, count]) =>
        item(
          CATEGORY_LABEL[category],
          href(site, `/c/${category}`),
          `${CATEGORY_BLURB[category]} ${count.toLocaleString('en-GB')} bots.`,
        ),
      ),
    ),
    '',
    section(
      'Notable bots',
      'The current top of the public ranking. Sharing on X, not an install count. See Stats for the method.',
      notable.map((entry) => item(entry.name, href(site, `/${entry.slug}`), entry.tagline)),
    ),
    '',
    section('Optional', 'Secondary files for crawlers that want the full URL list or the source.', [
      item(
        'Sitemap',
        href(site, '/sitemap-index.xml'),
        'Full list of indexable pages, including every bot.',
      ),
      item(
        'GitHub',
        'https://github.com/howffdotdev/howff',
        'Source for the site, stories, and bot files.',
      ),
    ]),
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

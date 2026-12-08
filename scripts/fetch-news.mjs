// Fetches the latest IT headlines from public RSS/Atom feeds into src/content/news.json.
// Runs before every build (npm "prebuild"). Only titles, links, source names and dates are kept:
// the site links to the original articles and never republishes their text.
// If a feed fails, it is skipped; if every feed fails, the previous news.json is kept.
import { readFile, writeFile } from "node:fs/promises";

const OUT = new URL("../src/content/news.json", import.meta.url);
const PER_FEED = 4;
const PER_CATEGORY = 9;
const TIMEOUT_MS = 10_000;

const FEEDS = [
  { category: "cloud", source: "AWS", url: "https://aws.amazon.com/about-aws/whats-new/recent/feed/" },
  { category: "cloud", source: "Azure", url: "https://azure.microsoft.com/en-us/blog/feed/" },
  { category: "cloud", source: "HashiCorp", url: "https://www.hashicorp.com/blog/feed.xml" },
  { category: "cloud", source: "Kubernetes", url: "https://kubernetes.io/feed.xml" },
  { category: "cloud", source: "CNCF", url: "https://www.cncf.io/feed/" },
  { category: "tech", source: "Le Monde Informatique", url: "https://www.lemondeinformatique.fr/flux-rss/thematique/toutes-les-actualites/rss.xml" },
  { category: "tech", source: "LeMagIT", url: "https://www.lemagit.fr/rss/ContentSyndication.xml" },
  { category: "tech", source: "ZDNet France", url: "https://www.zdnet.fr/feeds/rss/actualites/" },
  { category: "security", source: "CERT-FR", url: "https://www.cert.ssi.gouv.fr/feed/" },
  { category: "security", source: "The Hacker News", url: "https://feeds.feedburner.com/TheHackersNews" },
  { category: "security", source: "BleepingComputer", url: "https://www.bleepingcomputer.com/feed/" },
];

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .replace(/\s+/g, " ")
    .trim();

const tag = (xml, name) => xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"))?.[1];

function parse(xml) {
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) ?? [];
  return blocks.map((b) => {
    const atomLink = b.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/i)?.[1] ?? b.match(/<link[^>]*href="([^"]+)"/i)?.[1];
    const link = decode(tag(b, "link") ?? "") || atomLink || "";
    const date = decode(tag(b, "pubDate") ?? tag(b, "published") ?? tag(b, "updated") ?? tag(b, "dc:date") ?? "");
    return { title: decode(tag(b, "title") ?? ""), link, date };
  });
}

async function fetchFeed(feed) {
  const res = await fetch(feed.url, {
    headers: { "user-agent": "portfolio-news/1.0 (static site build)", accept: "application/rss+xml, application/atom+xml, application/xml, text/xml" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const items = parse(await res.text())
    .filter((i) => i.title && /^https:\/\//.test(i.link))
    .map((i) => {
      const t = Date.parse(i.date);
      return { title: i.title.slice(0, 220), url: i.link, source: feed.source, category: feed.category, date: Number.isNaN(t) ? null : new Date(t).toISOString() };
    })
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
    .slice(0, PER_FEED);
  if (!items.length) throw new Error("no items");
  return items;
}

const results = await Promise.allSettled(FEEDS.map(fetchFeed));
results.forEach((r, i) => console.log(`${r.status === "fulfilled" ? "ok  " : "skip"} ${FEEDS[i].source}${r.status === "rejected" ? ` (${r.reason?.message ?? r.reason})` : ` (${r.value.length})`}`));

const all = results.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
if (!all.length) {
  console.warn("news: every feed failed, keeping the previous news.json");
  try {
    await readFile(OUT);
  } catch {
    await writeFile(OUT, JSON.stringify({ updated: null, items: [] }, null, 2) + "\n");
  }
  process.exit(0);
}

const byDate = (a, b) => (b.date ?? "").localeCompare(a.date ?? "");
const items = ["cloud", "tech", "security"].flatMap((c) => all.filter((i) => i.category === c).sort(byDate).slice(0, PER_CATEGORY));
await writeFile(OUT, JSON.stringify({ updated: new Date().toISOString(), items }, null, 2) + "\n");
console.log(`news: ${items.length} headlines written`);

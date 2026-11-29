import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const [root, base] = process.argv.slice(2);
if (!root || !base || !existsSync(join(root, "index.html"))) {
  console.error(
    "check-site: usage: node scripts/check-site.mjs <public directory> <base URL>; build the site first",
  );
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
const files = walk(root);
const pages = files.filter((file) => file.endsWith(".html"));
const problems = [];
const problem = (file, message) => problems.push(`${relative(root, file)}: ${message}`);

const local = (url) => {
  if (url.startsWith(base)) return `/${url.slice(base.length)}`;
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  return null;
};
const target = (path) => {
  const clean = decodeURIComponent(path.split("#")[0].split("?")[0]);
  const file = join(root, clean);
  if (existsSync(file) && statSync(file).isDirectory()) return join(file, "index.html");
  return file;
};
const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) {
    const html = readFileSync(file, "utf8");
    ids.set(file, new Set([...html.matchAll(/\sid="?([^"\s>]+)"?/g)].map((match) => match[1])));
  }
  return ids.get(file);
};

for (const page of pages) {
  const html = readFileSync(page, "utf8");
  const isRedirect = /<meta http-equiv="?refresh/i.test(html);
  if (isRedirect) continue;

  if (!/<html[^>]*\slang="?[a-z]{2}/i.test(html)) problem(page, "the html element has no lang");
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) problem(page, `${h1} h1 elements, expected 1`);
  const isHome = page === join(root, "index.html");
  const isNotFound = page.endsWith("404.html");
  if (!isNotFound && !/<meta name="?description"? content="?[^">]/.test(html)) {
    problem(page, "no meta description");
  }

  for (const [, tag, attribute, url] of html.matchAll(
    /<(script|link|img|source|iframe|video|audio)\b[^>]*?\s(src|href)="?([^"\s>]+)"?/g,
  )) {
    if (
      tag === "link" &&
      !/rel="?(stylesheet|preload|modulepreload|icon|apple-touch-icon|manifest)/.test(
        html.slice(html.lastIndexOf("<link", html.indexOf(url)), html.indexOf(url)),
      )
    )
      continue;
    if (/^(https?:)?\/\//.test(url) && !url.startsWith(base)) {
      problem(page, `${tag} ${attribute} loads from another origin: ${url}`);
    }
  }
  if (/url\((["']?)(https?:)?\/\//.test(html))
    problem(page, "inline CSS loads a URL from another origin");

  for (const [, url] of html.matchAll(/<a\b[^>]*?\shref="?([^"\s>]+)"?/g)) {
    const href = url.replaceAll("&amp;", "&");
    if (href.startsWith("#")) {
      if (href.length > 1 && !idsOf(page).has(decodeURIComponent(href.slice(1)))) {
        problem(page, `link to ${href}, which is not on the page`);
      }
      continue;
    }
    const path = local(href);
    if (path === null) continue;
    const file = target(path);
    if (!existsSync(file)) {
      problem(page, `link to ${href}, which is not in the site`);
      continue;
    }
    const fragment = path.split("#")[1];
    if (fragment && file.endsWith(".html") && !idsOf(file).has(decodeURIComponent(fragment))) {
      problem(page, `link to ${href}, but the page has no #${fragment}`);
    }
  }

  if (!isHome && !isNotFound) {
    const markdown = html.match(
      /<link rel="?alternate"? type="?text\/markdown"? href="?([^"\s>]+)"?/,
    );
    if (!markdown) problem(page, "no link rel=alternate to its Markdown version");
    else if (!existsSync(target(local(markdown[1]) ?? "/missing"))) {
      problem(page, `its Markdown version ${markdown[1]} is not in the site`);
    }
  }
}

const manifestFile = join(root, "site.webmanifest");
if (!existsSync(manifestFile)) {
  problems.push("site.webmanifest: missing");
} else {
  let manifest = {};
  try {
    manifest = JSON.parse(readFileSync(manifestFile, "utf8"));
  } catch {
    problems.push("site.webmanifest: not JSON");
  }
  const title = readFileSync(join(root, "index.html"), "utf8").match(
    /<title>([^<]*)<\/title>/,
  )?.[1];
  if (!manifest.name || manifest.name !== title?.trim()) {
    problems.push(`site.webmanifest: name is ${JSON.stringify(manifest.name)}, not the site title`);
  }
  for (const icon of manifest.icons ?? []) {
    const path = local(new URL(icon.src, base).href);
    if (!existsSync(target(path ?? "/missing"))) {
      problems.push(`site.webmanifest: icon ${icon.src} is not in the site`);
    }
  }
}

const llms = join(root, "llms.txt");
if (!existsSync(llms)) {
  problems.push("llms.txt: missing");
} else {
  const text = readFileSync(llms, "utf8");
  if (!/^# .+\n\n> .+/.test(text))
    problems.push("llms.txt: does not start with an H1 and a block quote");
  const links = [...text.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map((match) => match[1]);
  const own = links.filter((url) => url.startsWith(base));
  for (const url of own) {
    if (!existsSync(target(local(url))))
      problems.push(`llms.txt: lists ${url}, which is not in the site`);
  }
  const listed = new Set(own.map((url) => target(local(url))));
  for (const file of files.filter((name) => name.endsWith(".md"))) {
    if (!listed.has(file)) problems.push(`llms.txt: does not list ${relative(root, file)}`);
  }
}

for (const file of files.filter((name) => name.endsWith(".css"))) {
  const css = readFileSync(file, "utf8");
  for (const [, url] of css.matchAll(/url\(["']?((?:https?:)?\/\/[^"')]+)/g)) {
    if (!url.startsWith(base)) problem(file, `loads ${url} from another origin`);
  }
}

if (problems.length > 0) {
  console.error(`check-site: ${problems.length} problems\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(
  `check-site: ${pages.length} pages, ${files.filter((name) => name.endsWith(".md")).length} Markdown versions, llms.txt and the web manifest are consistent`,
);

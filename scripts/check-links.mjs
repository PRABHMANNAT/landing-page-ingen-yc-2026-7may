import { createRequire } from "node:module";
const { parse } = createRequire(import.meta.url)(
  "next/dist/compiled/node-html-parser",
);
const origin = new URL(process.env.SITE_URL || "http://127.0.0.1:3001");
const sitemap = await fetch(new URL("/sitemap.xml", origin));
if (!sitemap.ok)
  throw Error("Start iNGEN locally or set SITE_URL before checking links");
const queue = new Set([
  "/",
  "/login",
  "/features?view=student",
  ...Array.from(
    (await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g),
    (m) => new URL(m[1]).pathname,
  ),
]);
const documents = new Map(),
  anchors = [],
  errors = [],
  titles = new Set(),
  descriptions = new Set(),
  images = new Set();
for (const page of queue) {
  try {
    const response = await fetch(new URL(page, origin), {
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) {
      errors.push(page + " HTTP " + response.status);
      continue;
    }
    if (!response.headers.get("content-type")?.includes("text/html")) continue;
    const dom = parse(await response.text());
    documents.set(page, dom);
    // A fallback should never silently turn a published guide into a signup page.
    if (response.redirected && new URL(response.url).pathname === "/signup")
      errors.push(page + " unexpectedly fell through to signup");
    if (!response.redirected && !page.includes("?")) {
      for (const [value, seen, label] of [
        [dom.querySelector("title")?.text, titles, "title"],
        [
          dom
            .querySelector('meta[name="description"]')
            ?.getAttribute("content"),
          descriptions,
          "description",
        ],
        [
          dom
            .querySelector('meta[property="og:image"]')
            ?.getAttribute("content"),
          images,
          "OG image",
        ],
      ]) {
        if (!value || seen.has(value))
          errors.push(page + " missing or duplicate " + label);
        seen.add(value);
      }
    }
    for (const link of dom.querySelectorAll("a[href]")) {
      const url = new URL(link.getAttribute("href"), response.url);
      if (
        ![origin.origin, "https://www.ingenworkspace.com"].includes(url.origin)
      )
        continue;
      const target = url.pathname + url.search;
      const label = link.text.trim().toLowerCase();
      if (
        ["book a demo", "join early access"].includes(label) &&
        url.pathname !== "/signup"
      )
        errors.push(page + " " + label + " should open the waitlist");
      queue.add(target);
      if (url.hash)
        anchors.push([page, target, decodeURIComponent(url.hash.slice(1))]);
    }
  } catch (error) {
    errors.push(page + " " + error.message);
  }
}
for (const [path, expected] of [
  ["/articles/check-unpublished", 307],
  ["/resources/check-unpublished", 307],
  ["/resources/check-unpublished.webp", 404],
  ["/unpublished-check", 307],
  ["/missing-check.webp", 404],
  ["/api/check-unpublished", 404],
]) {
  const res = await fetch(new URL(path, origin), { redirect: "manual" });
  if (
    res.status !== expected ||
    (expected === 307 &&
      (res.headers.get("location")?.includes(",") ||
        new URL(res.headers.get("location") ?? "", origin).pathname !==
          "/signup"))
  )
    errors.push(
      path +
        " unexpected fallback " +
        res.status +
        " " +
        res.headers.get("location"),
    );
  await res.body?.cancel();
}

const directory = documents.get("/resources");
for (const slug of [
  "dashboard",
  "aristotle",
  "sherlock",
  "interviews",
  "settings",
  "docs",
  "hiring-playbook",
  "proof-scoring",
  "partners",
  "help",
  "ai-audit",
]) {
  const path = "/resources/" + slug;
  if (!directory?.querySelector('footer a[href="' + path + '"]'))
    errors.push("Missing footer destination " + path);
  const guide = documents.get(path)?.querySelector("main article");
  if (!guide?.querySelector("h1") || guide.querySelectorAll("h2").length < 2)
    errors.push("Missing standalone article " + path);
}
const signup = documents.get("/signup");
if (
  !signup?.querySelector(
    'form[action="/api/waitlist"] input[type="email"][name="email"]',
  )
)
  errors.push("Missing email signup form");
if (!signup?.querySelector(".signup-welcome .signup-partners"))
  errors.push("Missing integrations in the signup panel");
for (const [from, path, id] of anchors) {
  if (!documents.get(path)?.getElementById(id))
    errors.push(from + " → " + path + "#" + id);
}
for (const src of images) {
  if (!src) continue;
  const url = new URL(src, origin);
  const res = await fetch(new URL(url.pathname + url.search, origin));
  if (!res.ok || !res.headers.get("content-type")?.startsWith("image/"))
    errors.push(src + " invalid OG image");
  await res.arrayBuffer();
}
console.log(
  queue.size +
    " URLs, " +
    anchors.length +
    " fragments, " +
    images.size +
    " share images",
);
if (errors.length) {
  console.error(errors);
  process.exitCode = 1;
} else console.log("All internal links and metadata passed.");

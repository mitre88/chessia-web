// Checks a running copy of the site: every page, language links, internal links, images and wording.
// Usage: node scripts/check.mjs [base]   (default http://127.0.0.1:4610)
import assert from "node:assert/strict";

const base = (process.argv[2] || "http://127.0.0.1:4610").replace(/\/$/, "");
const SITE = "https://chessia-web.vercel.app";
const MAIL = "bedr10_capacitacion@hotmail.com";
const STORE = "https://apps.apple.com/app/id6761317879";
const pages = {
  "/": ["en", "Can you beat the AI?"],
  "/privacy": ["en", "Privacy Policy"],
  "/support": ["en", "Support"],
  "/terms": ["en", "Terms of Use"],
  "/es": ["es", "¿Puedes vencer a la IA?"],
  "/es/privacy": ["es", "Política de privacidad"],
  "/es/support": ["es", "Soporte"],
  "/es/terms": ["es", "Términos de uso"],
};
// Things the app does not have, plus other spellings of its name
const banned = [/iPhone Duo/i, /Face ID/i, /multiplayer|multijugador/i, /award|premio/i, /AjedrezIA|ChessAI\b|Chess IA|ÉchecsIA/, /\$\d/, /Private Cloud/i, /\blorem ipsum\b|\bTODO\b/];

const get = (path) => fetch(base + path, { redirect: "manual" });
const text = (html) => html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<\/?b>/g, "").replace(/<[^>]+>/g, " ").replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ");
const seen = new Map();
const wanted = new Set();

for (const [path, [lang, h1]] of Object.entries(pages)) {
  const res = await get(path);
  assert.equal(res.status, 200, `${path}: HTTP ${res.status}`);
  const html = await res.text();
  seen.set(path, html);
  assert.match(html, new RegExp(`<html[^>]*lang="${lang}"`), `${path}: wrong language`);
  assert.equal([...html.matchAll(/<h1[ >]/g)].length, 1, `${path}: needs one h1`);
  assert.ok(html.includes(`>${h1}</h1>`), `${path}: h1 is not "${h1}"`);
  assert.ok(html.includes(`rel="canonical" href="${SITE}${path === "/" ? "" : path}`), `${path}: canonical`);
  const pair = path.replace(/^\/es/, "") || "/";
  for (const other of [pair, pair === "/" ? "/es" : `/es${pair}`]) assert.ok(html.includes(`href="${other}"`), `${path}: no link to ${other}`);
  assert.ok(html.includes(STORE), `${path}: no App Store link`);
  assert.match(html, /name="apple-itunes-app" content="app-id=6761317879"/);
  if (!/^(\/|\/es)$/.test(path)) assert.ok(html.includes(MAIL), `${path}: no contact`);
  for (const rule of banned) assert.doesNotMatch(text(html), rule, `${path}: ${rule}`);
  for (const img of html.matchAll(/<img[^>]*>/g)) assert.match(img[0], / alt="/, `${path}: image without alt`);
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"/][^"]*|\/)"/g)) wanted.add(url);
  for (const [, url] of html.matchAll(new RegExp(`content="${SITE}(/img/[^"]+)"`, "g"))) wanted.add(url);
}
for (const url of wanted) {
  const [path, hash] = url.split("#");
  if (hash) {
    assert.ok(seen.get(path)?.includes(`id="${hash}"`), `${url}: no such section`);
    continue;
  }
  const res = await get(path);
  assert.equal(res.status, 200, `${url}: HTTP ${res.status}`);
  await res.arrayBuffer();
}
for (const path of ["/sitemap.xml", "/robots.txt"]) assert.equal((await get(path)).status, 200, path);
for (const path of ["/no-such-page", "/es/no-such-page"]) assert.equal((await get(path)).status, 404, `${path} should be 404`);
console.log(`ok: ${seen.size} pages and ${wanted.size} links on ${base}`);

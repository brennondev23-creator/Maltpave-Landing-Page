import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL(".", import.meta.url);
const readSiteFile = (name) => readFile(new URL(name, root), "utf8");

test("single landing page directs visitors to the MaltPave Bot WhatsApp number", async () => {
  const html = await readSiteFile("index.html");

  assert.match(html, /<title>MaltPave Bot \| Chat on WhatsApp<\/title>/);
  assert.match(html, /Chat with MaltPave Bot on WhatsApp about your paving or construction enquiry/);
  assert.match(html, /wa\.me\/263790886944/);
  assert.match(html, /\+263 790 886 944/);
  assert.doesNotMatch(html, /What we help with|How it works|Paving enquiries|Construction enquiries/);
  assert.match(html, /name="viewport"/);
});

test("landing page uses local brand assets and responsive, reduced-motion styles", async () => {
  const html = await readSiteFile("index.html");
  const css = await readSiteFile("styles.css");

  assert.match(html, /assets\/maltpave-logo\.png/);
  assert.match(html, /assets\/roadwork\.jpg/);
  assert.match(html, /aria-label="Open WhatsApp chat with MaltPave Bot at \+263 790 886 944"/);
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);

  await Promise.all([
    access(new URL("assets/maltpave-logo.png", root)),
    access(new URL("assets/roadwork.jpg", root)),
  ]);
});

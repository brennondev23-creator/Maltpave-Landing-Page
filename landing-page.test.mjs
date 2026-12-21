import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL(".", import.meta.url);
const readSiteFile = (name) => readFile(new URL(name, root), "utf8");

test("landing page identifies MaltPave Bot and links enquiries to the provided WhatsApp number", async () => {
  const html = await readSiteFile("index.html");

  assert.match(html, /<title>MaltPave Bot \| Start your project enquiry<\/title>/);
  assert.match(html, /paving or construction/);
  assert.match(html, /wa\.me\/263790886944/);
  assert.match(html, /href="tel:\+263790886944"/);
  assert.match(html, /name="viewport"/);
});

test("landing page references local assets and responsive styling", async () => {
  const html = await readSiteFile("index.html");
  const css = await readSiteFile("styles.css");

  assert.match(html, /assets\/maltpave-logo\.png/);
  assert.match(html, /assets\/roadwork\.jpg/);
  assert.match(html, /aria-label="Main navigation"/);
  assert.match(css, /@media \(max-width: 720px\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);

  await Promise.all([
    access(new URL("assets/maltpave-logo.png", root)),
    access(new URL("assets/roadwork.jpg", root)),
  ]);
});

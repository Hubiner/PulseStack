import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");

function runTest(name, fn) {
  try {
    fn();
    console.log(`PASS ${name}`);
  } catch (error) {
    console.error(`FAIL ${name}`);
    throw error;
  }
}

runTest("index inclui metadados essenciais para publicação", () => {
  assert.match(html, /<meta\s+name="theme-color"/i);
  assert.match(html, /<meta\s+property="og:title"/i);
  assert.match(html, /<meta\s+property="og:description"/i);
  assert.match(html, /<meta\s+property="og:type"\s+content="website"/i);
  assert.match(html, /<link\s+rel="icon"[^>]+favicon\.svg"/i);
});

runTest("README documenta preview e deploy na Vercel", () => {
  assert.match(readme, /^## Preview$/im);
  assert.match(readme, /^## Deploy na Vercel$/im);
  assert.match(readme, /preview-desktop\.png/i);
  assert.match(readme, /preview-mobile\.png/i);
});

runTest("assets de preview para o README existem", () => {
  assert.equal(existsSync("docs/readme/preview-desktop.png"), true);
  assert.equal(existsSync("docs/readme/preview-mobile.png"), true);
  assert.equal(existsSync("src/assets/favicon.svg"), true);
});

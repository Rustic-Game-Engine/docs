import assert from "node:assert/strict";
import test from "node:test";
import { load } from "../scripts/load-lib.mjs";
import { sampleEase } from "../lib/easing.ts";
import { searchDocs } from "../lib/docs-search.ts";

const { allDocs } = load("docs-catalog.ts");
const { readDoc, buildSearchIndex } = load("docs.ts");
const { apiCategories } = load("api-reference.ts");

test("sidebar parents are reachable within the same group", () => {
  for (const page of allDocs) {
    const seen = new Set();
    let entry = page;
    while (entry.parent) {
      assert(!seen.has(entry.slug), page.slug);
      seen.add(entry.slug);
      entry = allDocs.find(d => d.slug === entry.parent && d.group === page.group);
      assert(entry, page.slug);
    }
  }
});

test("common tasks and symptoms rank first in the full engine index", async () => {
  const entries = await buildSearchIndex("Engine");
  const tasks = {
    troubleshooting: ["black screen", "blank viewport", "camera not working", "character not moving", "keyboard input not working", "script not running"],
    "tutorials/first-game": ["first playable scene", "move a cube"],
    "getting-started/installation": ["install Rustic"],
    "guides/editor/build-project": ["export game"],
    "api/transforms/get-translation": ["get_translation"],
    "api/transforms/set-translation": ["change object position"],
    "guides/cameras-and-lights/light": ["create a light"],
    "guides/scene-lifecycle": ["load a scene"],
    "guides/gameplay-actions/audio": ["play audio"],
    "guides/physics": ["add physics"],
    "guides/scene-effects/particles": ["create particles"],
  };
  for (const [slug, queries] of Object.entries(tasks)) {
    for (const query of queries) assert.equal(searchDocs(entries, query)[0]?.slug, slug, query);
  }
});

test("curve samples preserve endpoints, symmetry and intentional overshoot", () => {
  const { calls } = apiCategories.find(category => category.slug === "api/ease");
  for (const { signature } of calls) {
    const name = signature.slice(5);
    assert.equal(sampleEase(name, 0), 0);
    assert.equal(sampleEase(name, 1), 1);
    const mirror = name.startsWith("InOut") ? name : name.startsWith("Out") ? name.replace(/^Out/, "In") : name.replace(/^In/, "Out");
    for (let i = 1; i < 100; i++) {
      assert(Math.abs(sampleEase(name, i/100) + sampleEase(mirror, 1-i/100) - 1) < 1e-8, name);
    }
  }
  assert.equal(sampleEase("InQuad", .25), .0625);
  assert.equal(sampleEase("OutQuad", .25), .4375);
  assert(sampleEase("OutElastic", .15) > 1);
  assert(sampleEase("InBack", .2) < 0);
});

test("call pages keep examples and prerequisites specific to the operation", async () => {
  for (const page of allDocs.filter(d => d.source.startsWith("api-call:"))) {
    const md = await readDoc(page.source);
    const snippets = [...md.matchAll(/^```\w+\n([\s\S]*?)\n```/gm)].map(match => match[1]);
    assert(md.indexOf("## Signature") < md.indexOf("## Parameters"), page.slug);
    if (/\/(get-(translation|property|attribute|object-attribute|environment|active|loaded)|is-loaded)$/.test(page.slug)) {
      for (const code of snippets) assert.doesNotMatch(code, /set_|edit_|setEnvironment|setSkyTexture|switchTo|\b(un)?load\(/, page.slug);
    }
    if (page.slug.endsWith("/overlap")) assert.doesNotMatch(md, /nearest hit/);
    if (page.parent === "api/ease") assert.doesNotMatch(md, /prints 5/);
    if (page.parent === "api/scene-lifecycle") {
      for (const code of snippets) assert.equal((code.match(/(?:\.|->)scene(?:\.|->)/g) ?? []).length, 1, page.slug);
    }
  }
});

test("published pages avoid duplicate sections, repeated paragraphs and obsolete status claims", async () => {
  for (const page of allDocs) {
    const text = (await readDoc(page.source)).replace(/```[\s\S]*?```/g, "");
    const sections = text.match(/^## .+$/gm) ?? [];
    assert.equal(sections.length, new Set(sections).size, page.slug);
    const paragraphs = text.split(/\n\s*\n/).map(p => p.trim()).filter(p => p.length >= 120 && /^[A-Z]/.test(p));
    assert.equal(paragraphs.length, new Set(paragraphs).size, page.slug);
    assert.doesNotMatch(text, /no verified browser or mobile game export|does not implement shadow casting|List\(\)` currently returns path strings|Collision callbacks remain unavailable|Hosted runtime \(default for new build settings\)/i, page.slug);
  }
});

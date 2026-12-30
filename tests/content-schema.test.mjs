import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { listImages, listModels, parseContent } from "../lib/content-schema.mjs";

const sample = () => JSON.parse(readFileSync(new URL("../data/data.json", import.meta.url), "utf8"));
const problem = (change) => {
  const content = sample();
  change(content);
  try { parseContent(content); } catch (error) { return error.message; }
  return "";
};

test("the sample content is valid", () => assert.ok(parseContent(sample()).projects.length));

test("a missing project field names the project", () => {
  const title = sample().projects[2].title;
  assert.ok(problem((content) => { delete content.projects[2].image.alt; }).includes(`Project 3 (${title}) → image.alt: is missing`));
});

test("a misspelled field is reported", () => {
  assert.match(problem((content) => { content.hero.titel = "Hi"; }), /titel/);
});

test("duplicate project ids are reported", () => {
  assert.match(problem((content) => { content.projects[1].id = content.projects[0].id; }), /more than one project/);
});

test("unsafe links and images are rejected", () => {
  for (const url of ["javascript:alert(1)", "data:text/html,x", "http://example.com", "//example.com", "/\\example.com", "/\t/example.com", "https://user:secret@example.com"]) {
    assert.match(problem((content) => { content.contact.socials[0].url = url; }), /https/, url);
    assert.match(problem((content) => { content.nav.links[0].href = url; }), /must start with/, url);
    assert.match(problem((content) => { content.projects[0].image.src = url; }), /must be a file/, url);
  }
  assert.match(problem((content) => { content.projects[0].image.src = "/../secret.png"; }), /must be a file/);
});

test("email is optional, but must be a real address when given", () => {
  assert.equal(problem((content) => { content.contact.email = null; }), "");
  assert.match(problem((content) => { content.contact.email = "nobody"; }), /email address/);
});

test("a scroll length outside the limits is reported", () => {
  assert.match(problem((content) => { content.hero.object.scrollScreens = 50; }), /scrollScreens/);
});

test("the 3D object and optional images can be turned off", () => {
  const content = sample();
  content.site.icon = null;
  content.hero.object = null;
  content.hero.image = null;
  content.about.portrait = null;
  const parsed = parseContent(content);
  assert.equal(listImages(parsed).length, content.projects.length);
  assert.deepEqual(listModels(parsed), []);
});

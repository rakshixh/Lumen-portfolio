import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";
import { contentSecurityPolicy, remoteImagePatterns, securityHeaders } from "../lib/security.mjs";

// The matcher Next.js itself uses, so a change in its pattern rules shows up here.
const { hasRemoteMatch } = createRequire(import.meta.url)("next/dist/shared/lib/match-remote-pattern");
const allows = (patterns, address) => hasRemoteMatch([], patterns, new URL(address));

test("the published site optimises only the exact outside images in the content", () => {
  for (const image of ["https://example.com/a/photo.jpg?w=2", "https://example.com/my photo (1)[x].jpg", "https://example.com:8443/@me/a+b!.jpg"]) {
    const patterns = remoteImagePatterns(["/images/local.webp", image], false);
    assert.equal(patterns.length, 1);
    assert.ok(allows(patterns, image), image);
    for (const other of ["https://example.com/other.jpg", "https://evil.example/a/photo.jpg?w=2", `${image}9`, image.replace("https:", "http:")]) {
      assert.ok(!allows(patterns, other), other);
    }
  }
});

test("development allows other images on the same host", () => {
  assert.ok(allows(remoteImagePatterns(["https://example.com/a.jpg"], true), "https://example.com/b.jpg"));
});

test("development-only permissions stay out of the published policy", () => {
  assert.match(contentSecurityPolicy(true), /'unsafe-eval'/);
  assert.doesNotMatch(contentSecurityPolicy(false), /'unsafe-eval'|ws:/);
});

test("hosting without the image optimiser allows only the listed image sites", () => {
  assert.match(contentSecurityPolicy(false), /img-src 'self' data: blob:;/);
  assert.match(contentSecurityPolicy(false, ["https://example.com"]), /img-src 'self' data: blob: https:\/\/example\.com;/);
});

test("the main protections are always sent", () => {
  const headers = Object.fromEntries(securityHeaders(false).map(({ key, value }) => [key, value]));
  assert.equal(headers["X-Content-Type-Options"], "nosniff");
  assert.equal(headers["X-Frame-Options"], "DENY");
  for (const rule of ["object-src 'none'", "script-src-attr 'none'", "frame-ancestors 'none'", "base-uri 'self'"]) {
    assert.ok(headers["Content-Security-Policy"].split("; ").includes(rule), rule);
  }
});

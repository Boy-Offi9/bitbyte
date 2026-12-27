import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { checkGitRemote, needsRefresh } from "../bots/gitVerify.js";

// gitVerify.js also exports verifyReachability as its default.
const { default: verifyReachability } = await import("../bots/gitVerify.js");
assert.equal(typeof verifyReachability, "function");

function makeLocalRepo() {
  const dir = mkdtempSync(path.join(tmpdir(), "bytebin-test-"));
  execFileSync("git", ["init", "--bare", "-q", dir]);
  return dir;
}

test("checkGitRemote accepts a real local bare repo", () => {
  const repo = makeLocalRepo();
  try {
    assert.equal(checkGitRemote(repo), true);
  } finally {
    rmSync(repo, { recursive: true, force: true });
  }
});

test("checkGitRemote rejects a missing repo", () => {
  assert.equal(checkGitRemote(path.join(tmpdir(), "bytebin-does-not-exist")), false);
});

test("checkGitRemote rejects empty and non-string urls", () => {
  assert.equal(checkGitRemote(""), false);
  assert.equal(checkGitRemote(null), false);
  assert.equal(checkGitRemote(42), false);
});

test("needsRefresh is true without a lastLive stamp", () => {
  assert.equal(needsRefresh({}), true);
  assert.equal(needsRefresh({ lastLive: null }), true);
  assert.equal(needsRefresh(null), true);
});

test("needsRefresh is false for a fresh stamp", () => {
  const now = Date.now();
  assert.equal(needsRefresh({ lastLive: now }, now), false);
  assert.equal(needsRefresh({ lastLive: now - 86400000 }, now), false);
});

test("needsRefresh is true once the week is up", () => {
  const now = Date.now();
  assert.equal(needsRefresh({ lastLive: now - 604800000 }, now), true);
  assert.equal(needsRefresh({ lastLive: now - 604800000 - 1000 }, now), true);
});

test("needsRefresh accepts string stamps", () => {
  const now = Date.now();
  assert.equal(needsRefresh({ lastLive: String(now) }, now), false);
  assert.equal(needsRefresh({ lastLive: String(now - 604800001) }, now), true);
});

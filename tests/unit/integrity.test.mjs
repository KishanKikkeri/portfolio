import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

test("all project slugs are unique and cross-references resolve", () => {
  const projText = fs.readFileSync(path.join(ROOT, "data/projects.ts"), "utf8");
  const slugs = [...projText.matchAll(/^\s{4}slug:\s*"([^"]+)"/gm)].map(
    (m) => m[1],
  );
  const slugSet = new Set(slugs);
  assert.equal(slugs.length, slugSet.size, "Duplicate project slugs found");
  assert.equal(slugs.length, 15, "Expected 15 portfolio projects");

  const achIds = new Set(
    [
      ...fs
        .readFileSync(path.join(ROOT, "data/achievements.ts"), "utf8")
        .matchAll(/^\s{4}id:\s*"([^"]+)"/gm),
    ].map((m) => m[1]),
  );
  const certIds = new Set(
    [
      ...fs
        .readFileSync(path.join(ROOT, "data/certifications.ts"), "utf8")
        .matchAll(/^\s{4}id:\s*"([^"]+)"/gm),
    ].map((m) => m[1]),
  );

  for (const rel of [
    "data/projects.ts",
    "data/achievements.ts",
    "data/certifications.ts",
    "data/skills.ts",
    "data/experience.ts",
  ]) {
    const text = fs.readFileSync(path.join(ROOT, rel), "utf8");
    for (const m of text.matchAll(
      /(?:relatedSlugs|relatedProjectSlugs|projectSlugs):\s*\[([^\]]*)\]/g,
    )) {
      for (const s of m[1].matchAll(/"([^"]+)"/g)) {
        assert.ok(slugSet.has(s[1]), `${rel} references missing slug ${s[1]}`);
      }
    }
    for (const m of text.matchAll(/relatedAchievementIds:\s*\[([^\]]*)\]/g)) {
      for (const s of m[1].matchAll(/"([^"]+)"/g)) {
        assert.ok(
          achIds.has(s[1]),
          `${rel} references missing achievement ${s[1]}`,
        );
      }
    }
    for (const m of text.matchAll(/relatedCertificationIds:\s*\[([^\]]*)\]/g)) {
      for (const s of m[1].matchAll(/"([^"]+)"/g)) {
        assert.ok(
          certIds.has(s[1]),
          `${rel} references missing certification ${s[1]}`,
        );
      }
    }
  }
});

test("no private credential ID or fake contact placeholder is exposed in UI code", () => {
  const dirs = ["app", "components"];
  function walk(dir) {
    let files = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) files = files.concat(walk(full));
      else if (/\.(ts|tsx)$/.test(entry.name)) files.push(full);
    }
    return files;
  }

  for (const file of dirs.flatMap((d) => walk(path.join(ROOT, d)))) {
    const content = fs.readFileSync(file, "utf8");
    assert.ok(
      !content.includes("2025H2S10GENAI-SR300129"),
      `Private credential ID leaked in ${file}`,
    );
    assert.ok(
      !content.includes('href="#"'),
      `Placeholder href="#" found in ${file}`,
    );
    assert.ok(
      !content.includes("TODO(Kishan)"),
      `Unresolved TODO placeholder found in ${file}`,
    );
  }
});

test("data/certifications.ts does not embed unconfirmed credential ID in rendered fields", () => {
  const certText = fs.readFileSync(
    path.join(ROOT, "data/certifications.ts"),
    "utf8",
  );
  const codeOnly = certText
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/.*$/gm, "");
  assert.ok(!codeOnly.includes("2025H2S10GENAI-SR300129"));
});

test("required documentation and release config files exist", () => {
  const expected = [
    ".env.example",
    ".github/workflows/ci.yml",
    "next.config.ts",
    "docs/CONTENT_VERIFICATION.md",
    "docs/ASSET_REQUIREMENTS.md",
    "docs/PHASE_1_TO_6_CLOSURE.md",
  ];
  for (const file of expected) {
    assert.ok(fs.existsSync(path.join(ROOT, file)), `Missing ${file}`);
  }
});

test("key content integrity guardrails remain intact", () => {
  const proj = fs.readFileSync(path.join(ROOT, "data/projects.ts"), "utf8");
  assert.ok(proj.includes("98.83 / 100"), "ThoughtGraph exact score missing");
  assert.ok(
    proj.includes("500 / 500"),
    "Orchestrate local deterministic eval metric missing",
  );
  assert.ok(
    proj.includes("NOT an official HackerRank score"),
    "Orchestrate local-eval disclaimer missing",
  );
  assert.ok(
    !/(?:Neo4j|recursive CTE)/i.test(proj.slice(proj.indexOf('slug: "uhos"'), proj.indexOf('slug: "athena"'))),
    "UHOS decision correction missing",
  );
  assert.ok(
    !proj.includes('slug: "entity"'),
    "Unverified ENTITY project must not be published",
  );
});

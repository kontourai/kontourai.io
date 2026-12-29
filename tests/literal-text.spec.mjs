import { globSync, readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

// Inspect the export before any script runs. Cloudflare's decoder can make
// a broken npm command look correct in a JavaScript-enabled browser.
const tokensIn = html => html.match(/<!--email_(?:off|on)-->|[\w.-]+@\d+\.\d+[\w.-]*|mailto:[^"'<>\s]+/g) ?? [];
const literals = tokens => tokens.filter(token => !token.startsWith("<!--"));
const examples = [];
for (const file of globSync("**/*.html", { cwd: "dist" })) {
  const html = readFileSync("dist/" + file, "utf8");
  const tokens = tokensIn(html);
  if (tokens.length) examples.push({ route: "/" + file.replace(/index\.html$/, ""), tokens });
}

test("published commands and contact links opt out of Cloudflare email rewriting", () => {
  const failures = [];
  expect(examples.length).toBeGreaterThan(0);
  for (const { route, tokens } of examples) {
    let inside = false;
    for (const token of tokens) {
      if (token === "<!--email_off-->") {
        if (inside) failures.push(route + " nested email_off");
        inside = true;
      } else if (token === "<!--email_on-->") {
        if (!inside) failures.push(route + " unmatched email_on");
        inside = false;
      } else if (!inside) {
        failures.push(route + " wrap in LiteralText: " + token);
      }
    }
    if (inside) failures.push(route + " unclosed email_off");
  }
  expect([...new Set(failures)]).toEqual([]);
});

// Opt in only after deployment. Compare every occurrence, including repeated
// versions in receipt excerpts and each feedback link's encoded subject.
if (process.env.CHECK_LIVE_LITERALS === "1") {
  test("live HTML preserves versions and mailto links without JavaScript", async ({ request }) => {
    test.setTimeout(90000);
    const differences = [];
    for (const { route, tokens } of examples) {
      const expected = literals(tokens);
      if (!expected.length) continue;
      const response = await request.get("https://kontourai.io" + route, { maxRedirects: 0, timeout: 10000 });
      expect(response.status(), route).toBe(200);
      const html = await response.text();
      const actual = literals(tokensIn(html));
      if (html.includes("data-cfemail=") || html.includes("/cdn-cgi/l/email-protection") ||
          JSON.stringify(actual) !== JSON.stringify(expected)) differences.push(route);
    }
    expect(differences).toEqual([]);
  });
}

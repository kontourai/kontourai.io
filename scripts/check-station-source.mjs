// Share Corpus's explicit checkout mapping across build, validation and browser tests.
// Hosted builds and CI must still resolve the reviewed sources from GitHub.
import { runContent } from "@kontourai/corpus/content";

const args = process.argv.slice(2);
const local = process.env.STATION_REVIEW_CHECKOUT;
const checkouts = [];
if (local) checkouts.push("kontourai/station=" + local);
if (args.length) {
  if (args.length !== 2 || args[0] !== "--checkout") throw new Error("Expected --checkout owner/repo=directory");
  checkouts.push(args[1]);
}
if (checkouts.length && (process.env.CI || process.env.GITHUB_ACTIONS || process.env.CF_PAGES)) {
  throw new Error("Station checkout overrides are for local review only.");
}
const result = await runContent({
  root: process.cwd(), manifest: "src/data/station-source-review.json", mode: "check", checkouts,
});
console.log(JSON.stringify(result, null, 2));
process.exitCode = result.exitCode;

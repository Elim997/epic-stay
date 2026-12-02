// PostToolUse hook: type-check after editing .ts/.tsx files under the app source dirs.
// Reports only errors in the edited file; skips silently if tsc can't run.
const { spawnSync } = require("child_process");
const path = require("path");
let raw = "";
process.stdin.on("data", (d) => (raw += d));
process.stdin.on("end", () => {
  let p = "";
  try { p = (JSON.parse(raw).tool_input || {}).file_path || ""; } catch {}
  if (!/\.tsx?$/.test(p)) return;
  const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const rel = path.relative(root, path.resolve(root, p)).split(path.sep).join("/");
  if (!/^(app|components|actions|hooks)\//.test(rel)) return;
  const r = spawnSync("npx tsc --noEmit --pretty false", {
    cwd: root,
    encoding: "utf8",
    shell: true,
  });
  if (r.error || r.status === null || r.status === 0) return;
  const mine = ((r.stdout || "") + (r.stderr || ""))
    .split("\n")
    .filter((l) => l.startsWith(rel + "("));
  if (mine.length) {
    console.error(mine.slice(0, 30).join("\n"));
    process.exit(2);
  }
});

// PreToolUse hook: block Edit/Write on secrets and lock files.
// Limitation: only covers the Edit/Write tools. Shell writes (e.g. echo > .env, npm install) are not intercepted.
let raw = "";
process.stdin.on("data", (d) => (raw += d));
process.stdin.on("end", () => {
  let p = "";
  try { p = (JSON.parse(raw).tool_input || {}).file_path || ""; } catch {}
  const name = p.split(String.fromCharCode(92)).join("/").split("/").pop();
  if (/^\.env(\..*)?$/.test(name) && !/\.(example|sample)$/.test(name)) {
    console.error(`Blocked: ${name} may contain secrets. Edit it yourself.`);
    process.exit(2);
  }
  if (name === "package-lock.json") {
    console.error("Blocked: package-lock.json is generated. Use npm install instead.");
    process.exit(2);
  }
});

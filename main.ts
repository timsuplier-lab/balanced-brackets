// Balanced Brackets Checker - make.fun entry
import * as fs from "fs";
const f = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + f, "utf8");
const lines = text.split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();
const open: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
const close = new Set([")", "]", "}"]);
const out: string[] = [];
for (const line of lines) {
  const stack: string[] = [];
  let ok = true;
  for (const ch of line) {
    if (open[ch]) stack.push(open[ch]);
    else if (close.has(ch)) {
      if (stack.pop() !== ch) { ok = false; break; }
    }
  }
  out.push(ok && stack.length === 0 ? "true" : "false");
}
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + f.replace(/\.in$/, ".out"), out.join("\n") + (out.length ? "\n" : ""));

// Reverse the lines of a file, every byte kept: a newline ends a line, the last newline ends the last line.
const fs = require("fs");
function solve(data: string): string {
  if (data.length === 0) return "";
  const lines = data.split("\n");
  if (data.endsWith("\n")) lines.pop();
  return lines.reverse().join("\n") + "\n";
}
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name).toString("latin1");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", Buffer.from(solve(data), "latin1"));

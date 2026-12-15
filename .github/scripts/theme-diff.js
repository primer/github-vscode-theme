// Compares built themes from two directories and prints a Markdown report.
// Usage: node theme-diff.js <base-themes-dir> <head-themes-dir> [--max-length N]
const fs = require("fs");
const path = require("path");

function flatten(theme) {
  const entries = new Map();
  const rules = [];
  for (const [key, value] of Object.entries(theme)) {
    if (key === "colors") {
      for (const [color, hex] of Object.entries(value)) entries.set(`colors › ${color}`, hex);
    } else if (key === "tokenColors") {
      const seen = new Map();
      for (const { scope, settings } of value) {
        let id = [].concat(scope ?? "(no scope)").join(", ");
        // Disambiguate rules that share the same scope list
        const count = (seen.get(id) ?? 0) + 1;
        seen.set(id, count);
        if (count > 1) id += ` (#${count})`;
        rules.push(id);
        for (const [setting, val] of Object.entries(settings)) entries.set(`tokenColors › ${id} › ${setting}`, val);
      }
    } else {
      entries.set(key, JSON.stringify(value));
    }
  }
  return { entries, rules };
}

// Later rules win over earlier ones with equal specificity, so moving a rule can change colors.
// Rules outside the longest common subsequence of shared rules are the ones that moved.
function movedRules(before, after) {
  const a = before.filter((id) => after.includes(id));
  const b = after.filter((id) => before.includes(id));
  const lengths = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      lengths[i][j] = a[i] === b[j] ? lengths[i + 1][j + 1] + 1 : Math.max(lengths[i + 1][j], lengths[i][j + 1]);
    }
  }
  const stable = new Set();
  for (let i = 0, j = 0; i < a.length && j < b.length; ) {
    if (a[i] === b[j]) {
      stable.add(a[i]);
      i++;
      j++;
    } else if (lengths[i + 1][j] >= lengths[i][j + 1]) {
      i++;
    } else {
      j++;
    }
  }
  return a.filter((id) => !stable.has(id));
}

function readThemes(dir) {
  const themes = new Map();
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
    themes.set(file, flatten(JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"))));
  }
  return themes;
}

function diffThemes(baseDir, headDir) {
  const base = readThemes(baseDir);
  const head = readThemes(headDir);
  const files = [...new Set([...base.keys(), ...head.keys()])].sort();
  const results = [];

  for (const file of files) {
    const before = base.get(file);
    const after = head.get(file);
    if (!before || !after) {
      results.push({ file, note: before ? "Theme removed." : "Theme added.", rows: [] });
      continue;
    }
    const rows = [];
    for (const key of new Set([...before.entries.keys(), ...after.entries.keys()])) {
      if (before.entries.get(key) !== after.entries.get(key)) rows.push([key, before.entries.get(key), after.entries.get(key)]);
    }
    for (const id of movedRules(before.rules, after.rules)) {
      rows.push([`tokenColors › ${id} › (rule position)`, before.rules.indexOf(id) + 1, after.rules.indexOf(id) + 1]);
    }
    if (rows.length) results.push({ file, rows });
  }
  return results;
}

const code = (value) => (value === undefined ? "_(none)_" : `\`${String(value).replace(/\|/g, "\\|")}\``);

function toMarkdown(results, maxLength = Infinity) {
  if (!results.length) return "No changes to the built themes.";

  const changed = results.reduce((sum, { rows }) => sum + rows.length, 0);
  let markdown = `**${changed}** value(s) changed across **${results.length}** theme file(s).`;
  for (const { file, note, rows } of results) {
    const body = note
      ? note
      : ["| Key | Before | After |", "| --- | --- | --- |"]
          .concat(rows.map(([key, from, to]) => `| ${code(key)} | ${code(from)} | ${code(to)} |`))
          .join("\n");
    const summary = note ? `<code>${file}</code>` : `<code>${file}</code> (${rows.length} change(s))`;
    const section = `\n\n<details>\n<summary>${summary}</summary>\n\n${body}\n\n</details>`;
    if (markdown.length + section.length > maxLength) {
      return `${markdown}\n\n_Diff truncated. See the workflow run summary for the full diff._`;
    }
    markdown += section;
  }
  return markdown;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const maxIndex = args.indexOf("--max-length");
  const maxLength = maxIndex === -1 ? Infinity : Number(args.splice(maxIndex, 2)[1]);
  const [baseDir, headDir] = args;
  if (!baseDir || !headDir) {
    console.error("Usage: node theme-diff.js <base-themes-dir> <head-themes-dir> [--max-length N]");
    process.exit(1);
  }
  process.stdout.write(`${toMarkdown(diffThemes(baseDir, headDir), maxLength)}\n`);
}

module.exports = { diffThemes, toMarkdown };

const assert = require("node:assert/strict");
const test = require("node:test");
const chroma = require("chroma-js");
const { getColors } = require("../src/colors");
const getTheme = require("../src/theme");

const variants = [
  "light",
  "light_high_contrast",
  "light_colorblind",
  "dark",
  "dark_high_contrast",
  "dark_colorblind",
  "dark_dimmed",
];

function syntaxColor(theme, scope) {
  const rule = theme.tokenColors.find(({ scope: scopes }) =>
    Array.isArray(scopes) ? scopes.includes(scope) : scopes === scope
  );
  assert.ok(rule, `Missing syntax scope: ${scope}`);
  return rule.settings.foreground;
}

function composite(color, background) {
  const foreground = chroma(color);
  return chroma.mix(background, foreground.alpha(1), foreground.alpha(), "rgb").hex();
}

test("modern themes use current Primer semantic and syntax tokens", () => {
  const uiTokens = {
    foreground: "fgColor-default",
    "editor.background": "bgColor-default",
    "editorLineNumber.foreground": "codeMirror-lineNumber-fgColor",
    focusBorder: "focus-outline-color",
    "button.background": "button-primary-bgColor-rest",
    "button.hoverBackground": "button-primary-bgColor-hover",
    "gitDecoration.addedResourceForeground": "fgColor-success",
    "gitDecoration.deletedResourceForeground": "fgColor-danger",
    "terminal.ansiGreen": "ansi-green",
    "terminal.ansiRed": "ansi-red",
  };
  const syntaxTokens = {
    comment: "prettylights-syntax-comment",
    keyword: "prettylights-syntax-keyword",
    "entity.name.function": "prettylights-syntax-entity",
    "entity.name.tag": "prettylights-syntax-entityTag",
    string: "prettylights-syntax-string",
    "invalid.illegal": "prettylights-syntax-invalidIllegal-text",
    "brackethighlighter.unmatched": "prettylights-syntax-bracketHighlighterUnmatched",
    "punctuation.definition.list.begin.markdown": "prettylights-syntax-markup-list",
    "markup.deleted": "prettylights-syntax-markup-deleted-text",
    "markup.ignored": "prettylights-syntax-markup-ignored-text",
    "storage.modifier.import": "prettylights-syntax-storageModifierImport",
  };

  for (const variant of variants) {
    const theme = getTheme({ theme: variant, name: variant });
    const tokens = require(`@primer/primitives/dist/docs/functional/themes/${variant.replace(/_/g, "-")}.json`);
    for (const [key, token] of Object.entries(uiTokens)) {
      assert.equal(theme.colors[key], chroma(tokens[token].value).hex(), `${variant}: ${key}`);
    }
    for (const [scope, token] of Object.entries(syntaxTokens)) {
      assert.equal(syntaxColor(theme, scope), chroma(tokens[token].value).hex(), `${variant}: ${scope}`);
    }
    const headingToken = variant.startsWith("dark") ? "prettylights-syntax-constant" : "prettylights-syntax-markup-heading";
    for (const scope of ["markup.heading", "meta.separator"]) {
      const heading = syntaxColor(theme, scope);
      assert.equal(heading, chroma(tokens[headingToken].value).hex(), `${variant}: ${scope}`);
      const ratio = chroma.contrast(heading, theme.colors["editor.background"]);
      assert.ok(ratio >= 4.5, `${variant}: ${scope} has contrast ${ratio.toFixed(2)}`);
    }
  }
});

test("modern theme colors are valid and key text and focus states remain legible", () => {
  const hexColor = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;

  for (const variant of variants) {
    const theme = JSON.parse(JSON.stringify(getTheme({ theme: variant, name: variant })));
    const colors = theme.colors;
    for (const [key, value] of Object.entries(colors)) {
      assert.match(value, hexColor, `${variant}: ${key}`);
    }
    for (const [index, rule] of theme.tokenColors.entries()) {
      for (const key of ["foreground", "background"]) {
        if (key in rule.settings) {
          assert.match(rule.settings[key], hexColor, `${variant}: token rule ${index} ${key}`);
        }
      }
    }

    const pairs = [
      ["editor.foreground", "editor.background", 4.5],
      ["textLink.foreground", "editor.background", 4.5],
      ["editorLineNumber.foreground", "editor.background", 4.5],
      ["button.foreground", "button.background", 4.5],
      ["button.secondaryForeground", "button.secondaryBackground", 4.5],
      ["badge.foreground", "badge.background", 4.5],
      ["list.activeSelectionForeground", "list.activeSelectionBackground", 4.5, "sideBar.background"],
      ["focusBorder", "editor.background", 3],
      ["surface.foreground", "surface.background", 4.5],
      ["modernSideBar.foreground", "modernSideBar.background", 4.5],
      ["modernTab.activeForeground", "modernTab.activeBackground", 4.5, "modernSideBar.background"],
      ["modernTab.hoverForeground", "modernTab.hoverBackground", 4.5, "modernSideBar.background"],
      ["modernActivityBarItem.activeForeground", "modernActivityBarItem.activeBackground", 4.5, "modernActivityBar.background"],
      ["modernActivityBarItem.hoverForeground", "modernActivityBarItem.hoverBackground", 4.5, "modernActivityBar.background"],
      ["modernEditorTab.activeForeground", "modernEditorTab.activeBackground", 4.5],
      ["modernEditorTab.hoverForeground", "modernEditorTab.hoverBackground", 4.5],
      ["modernEditorTab.activeForeground", "modernEditorTab.activeHoverBackground", 4.5],
    ];
    if (variant.endsWith("high_contrast")) {
      pairs.push(["editor.selectionForeground", "editor.selectionBackground", 7]);
    }

    for (const [foreground, background, minimum, underlay = "editor.background"] of pairs) {
      const ratio = chroma.contrast(colors[foreground], composite(colors[background], colors[underlay]));
      assert.ok(ratio >= minimum, `${variant}: ${foreground} on ${background} has contrast ${ratio.toFixed(2)}`);
    }
  }
});

test("Modern UI editor tab actions have opaque backgrounds matching their tab state", () => {
  for (const variant of variants) {
    const { colors } = getTheme({ theme: variant, name: variant });
    for (const state of ["active", "hover", "activeHover"]) {
      const action = colors[`modernEditorTab.${state}ActionBackground`];
      assert.equal(chroma(action).alpha(), 1, `${variant}: ${state} action opacity`);
      assert.equal(action, colors[`modernEditorTab.${state}Background`], `${variant}: ${state} action fill`);
    }
    assert.equal(chroma(colors["modernEditorTab.selectedActionBackground"]).alpha(), 1, variant);
  }
});

test("colorblind themes use blue for additions and orange for deletions", () => {
  for (const variant of ["light_colorblind", "dark_colorblind"]) {
    const { scale } = getColors(variant);
    const { colors } = getTheme({ theme: variant, name: variant });
    const dark = variant.startsWith("dark");

    assert.equal(
      colors["diffEditor.insertedTextBackground"],
      chroma(scale.blue[dark ? 3 : 2]).alpha(dark ? 0.3 : 0.5).hex(),
      variant
    );
    assert.equal(
      colors["diffEditor.removedTextBackground"],
      chroma(scale.orange[3]).alpha(dark ? 0.3 : 0.4).hex(),
      variant
    );
    assert.equal(colors["editorBracketHighlight.foreground2"], scale.blue[dark ? 2 : 5], variant);
    assert.equal(colors["editorBracketHighlight.foreground4"], scale.orange[dark ? 2 : 5], variant);
  }
});

test("unknown themes and missing color tokens fail explicitly", () => {
  assert.throws(() => getColors("unknown"), /Colors are missing/);
  assert.throws(() => getColors("light").color("missing-token"), /Invalid or missing color token/);
});

test("package.json contributes exactly the generated and classic themes", () => {
  const { themes } = require("../src/index");
  const contributed = require("../package.json").contributes.themes.map(({ path }) => path).sort();
  const classic = ["./themes/light.json", "./themes/dark.json"];
  const generated = themes.map(({ file }) => `./themes/${file}.json`);
  assert.deepEqual(contributed, [...generated, ...classic].sort());
});

test("classic themes are committed as static files", () => {
  for (const [file, name] of [["light", "GitHub Light"], ["dark", "GitHub Dark"]]) {
    const theme = require(`../themes/${file}.json`);
    assert.equal(theme.name, name);
    assert.ok(Object.keys(theme.colors).length > 0, file);
    assert.ok(theme.tokenColors.length > 0, file);
  }
});

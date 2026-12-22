function getSyntaxColors({ color, scale, lightDark }) {
  // Primer's dark markup-heading token (blue 5) is too low contrast on dark editor backgrounds.
  const markupHeading = lightDark(
    color("prettylights-syntax-markup-heading"),
    color("prettylights-syntax-constant")
  );

  return [
    {
      scope: ["comment", "punctuation.definition.comment", "string.comment"],
      settings: {
        foreground: color("prettylights-syntax-comment")
      },
    },
    {
      scope: [
        "constant.other.placeholder",
        "constant.character"
      ],
      settings: {
        foreground: color("prettylights-syntax-keyword")
      },
    },
    {
      scope: [
        "constant",
        "entity.name.constant",
        "variable.other.constant",
        "variable.other.enummember",
        "variable.language",
        "entity",
        "entity.name.tag.wildcard",
      ],
      settings: {
        foreground: color("prettylights-syntax-constant")
      },
    },
    {
      scope: [
        "entity.name",
        "meta.definition.variable"
      ],
      settings: {
        foreground: color("prettylights-syntax-variable")
      },
    },
    {
      scope: [
        "meta.jsx.children",
        "meta.block",
        "meta.tag.attributes",
        "entity.name.constant",
        "meta.object.member",
        "meta.embedded.expression",
        "support.constant.property-value.css",
        "constant.other.color.rgb-value",
        "support.constant.color",
      ],
      settings: {
        foreground: color("fgColor-default"),
      },
    },
    {
      "scope": [
        "entity.name.function",
        "support.function",
      ],
      "settings": {
        foreground: color("prettylights-syntax-entity")
      }
    },
    {
      "scope": [
        "entity.name.tag",
        "support.class.component"
      ],
      settings: {
        foreground: color("prettylights-syntax-entityTag")
      },
    },
    {
      scope: "keyword",
      settings: {
        foreground: color("prettylights-syntax-keyword")
      },
    },
    {
      scope: ["storage", "storage.type"],
      settings: {
        foreground: color("prettylights-syntax-keyword")
      },
    },
    {
      scope: [
        "variable.parameter.function",
        "storage.modifier.package",
        "storage.modifier.import",
        "storage.type.java",
      ],
      settings: {
        foreground: color("prettylights-syntax-storageModifierImport")
      },
    },
    {
      scope: [
        "string",
        "string punctuation.section.embedded source",
      ],
      settings: {
        foreground: color("prettylights-syntax-string")
      },
    },
    {
      scope: "support",
      settings: {
        foreground: color("prettylights-syntax-constant")
      },
    },
    {
      scope: "meta.property-name",
      settings: {
        foreground: color("prettylights-syntax-constant")
      },
    },
    {
      scope: "variable",
      settings: {
        foreground: color("prettylights-syntax-variable")
      },
    },
    {
      scope: "variable.other",
      settings: {
        foreground: color("prettylights-syntax-storageModifierImport")
      },
    },
    {
      scope: "invalid.broken",
      settings: {
        fontStyle: "italic",
        foreground: color("prettylights-syntax-bracketHighlighterUnmatched")
      },
    },
    {
      scope: "invalid.deprecated",
      settings: {
        fontStyle: "italic",
        foreground: color("prettylights-syntax-bracketHighlighterUnmatched")
      },
    },
    {
      scope: "invalid.illegal",
      settings: {
        fontStyle: "italic",
        background: color("prettylights-syntax-invalidIllegal-bg"),
        foreground: color("prettylights-syntax-invalidIllegal-text")
      },
    },
    {
      scope: "invalid.unimplemented",
      settings: {
        fontStyle: "italic",
        foreground: color("prettylights-syntax-bracketHighlighterUnmatched")
      },
    },
    {
      scope: "carriage-return",
      settings: {
        fontStyle: "italic underline",
        background: color("prettylights-syntax-carriageReturn-bg"),
        foreground: color("prettylights-syntax-carriageReturn-text"),
        content: "^M",
      },
    },
    {
      scope: "message.error",
      settings: {
        foreground: color("prettylights-syntax-bracketHighlighterUnmatched")
      },
    },
    {
      scope: "string variable",
      settings: {
        foreground: color("prettylights-syntax-constant")
      },
    },
    {
      scope: ["source.regexp", "string.regexp"],
      settings: {
        foreground: color("prettylights-syntax-string")
      },
    },
    {
      scope: [
        "string.regexp.character-class",
        "string.regexp constant.character.escape",
        "string.regexp source.ruby.embedded",
        "string.regexp string.regexp.arbitrary-repitition",
      ],
      settings: {
        foreground: color("prettylights-syntax-string")
      },
    },
    {
      scope: "string.regexp constant.character.escape",
      settings: {
        fontStyle: "bold",
        foreground: color("prettylights-syntax-stringRegexp")
      },
    },
    {
      scope: "support.constant",
      settings: {
        foreground: color("prettylights-syntax-constant")
      },
    },
    {
      scope: "support.variable",
      settings: {
        foreground: color("prettylights-syntax-constant")
      },
    },
    {
      scope: "support.type.property-name.json",
      settings: {
        foreground: lightDark(scale.green[6], scale.green[1])
      },
    },
    {
      scope: "meta.module-reference",
      settings: {
        foreground: color("prettylights-syntax-constant")
      },
    },
    {
      scope: "punctuation.definition.list.begin.markdown",
      settings: {
        foreground: color("prettylights-syntax-markup-list")
      },
    },
    {
      scope: ["markup.heading", "markup.heading entity.name"],
      settings: {
        fontStyle: "bold",
        foreground: markupHeading
      },
    },
    {
      scope: "markup.quote",
      settings: {
        foreground: color("prettylights-syntax-entityTag")
      },
    },
    {
      scope: "markup.italic",
      settings: {
        fontStyle: "italic",
        foreground: color("prettylights-syntax-markup-italic"),
      },
    },
    {
      scope: "markup.bold",
      settings: {
        fontStyle: "bold",
        foreground: color("prettylights-syntax-markup-bold"),
      },
    },
    {
      scope: ["markup.underline"],
      settings: {
        fontStyle: "underline",
      },
    },
    {
      scope: ["markup.strikethrough"],
      settings: {
        fontStyle: "strikethrough",
      },
    },
    {
      scope: "markup.inline.raw",
      settings: {
        foreground: color("prettylights-syntax-constant")
      },
    },
    {
      scope: [
        "markup.deleted",
        "meta.diff.header.from-file",
        "punctuation.definition.deleted",
      ],
      settings: {
        background: color("prettylights-syntax-markup-deleted-bg"),
        foreground: color("prettylights-syntax-markup-deleted-text")
      },
    },
    {
      scope: ["punctuation.section.embedded"],
      settings: {
        foreground: lightDark(scale.red[5], scale.red[3])
      },
    },
    {
      scope: [
        "markup.inserted",
        "meta.diff.header.to-file",
        "punctuation.definition.inserted",
      ],
      settings: {
        background: color("prettylights-syntax-markup-inserted-bg"),
        foreground: color("prettylights-syntax-markup-inserted-text")
      },
    },
    {
      scope: ["markup.changed", "punctuation.definition.changed"],
      settings: {
        background: color("prettylights-syntax-markup-changed-bg"),
        foreground: color("prettylights-syntax-markup-changed-text")
      },
    },
    {
      scope: ["markup.ignored", "markup.untracked"],
      settings: {
        foreground: color("prettylights-syntax-markup-ignored-text"),
        background: color("prettylights-syntax-markup-ignored-bg")
      },
    },
    {
      scope: "meta.diff.range",
      settings: {
        foreground: color("prettylights-syntax-metaDiffRange"),
        fontStyle: "bold",
      },
    },
    {
      scope: "meta.diff.header",
      settings: {
        foreground: color("prettylights-syntax-constant")
      },
    },
    {
      scope: "meta.separator",
      settings: {
        fontStyle: "bold",
        foreground: markupHeading
      },
    },
    {
      scope: "meta.output",
      settings: {
        foreground: color("prettylights-syntax-constant")
      },
    },
    {
      scope: [
        "brackethighlighter.tag",
        "brackethighlighter.curly",
        "brackethighlighter.round",
        "brackethighlighter.square",
        "brackethighlighter.angle",
        "brackethighlighter.quote",
      ],
      settings: {
        foreground: color("prettylights-syntax-bracketHighlighterAngle")
      },
    },
    {
      scope: "brackethighlighter.unmatched",
      settings: {
        foreground: color("prettylights-syntax-bracketHighlighterUnmatched")
      },
    },
    {
      scope: ["constant.other.reference.link", "string.other.link"],
      settings: {
        fontStyle: "underline",
        foreground: color("prettylights-syntax-constantOtherReferenceLink"),
      },
    },
    {
      scope: ["log.debug"],
      settings: {
        foreground: lightDark(scale.blue[6], scale.blue[2]),
      },
    },
    {
      scope: ["log.info"],
      settings: {
        foreground: color("fgColor-default"),
      },
    },
    {
      scope: ["log.warning"],
      settings: {
        foreground: lightDark(scale.orange[6], scale.orange[2]),
      },
    },
    {
      scope: ["log.error"],
      settings: {
        foreground: lightDark(scale.red[7], scale.red[2]),
      },
    },
  ];
}

module.exports = getSyntaxColors;

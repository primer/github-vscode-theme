function getSyntaxColors({ color, scale, lightDark }) {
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
        "variable.parameter.function",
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
        "storage.modifier.package",
        "storage.modifier.import",
        "storage.type.java",
      ],
      settings: {
        foreground: color("fgColor-default"),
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
        foreground: color("fgColor-default"),
      },
    },
    {
      scope: "invalid.broken",
      settings: {
        fontStyle: "italic",
        foreground: lightDark(scale.red[7], scale.red[2])
      },
    },
    {
      scope: "invalid.deprecated",
      settings: {
        fontStyle: "italic",
        foreground: lightDark(scale.red[7], scale.red[2])
      },
    },
    {
      scope: "invalid.illegal",
      settings: {
        fontStyle: "italic",
        foreground: lightDark(scale.red[7], scale.red[2])
      },
    },
    {
      scope: "invalid.unimplemented",
      settings: {
        fontStyle: "italic",
        foreground: lightDark(scale.red[7], scale.red[2])
      },
    },
    {
      scope: "carriage-return",
      settings: {
        fontStyle: "italic underline",
        background: lightDark(scale.red[5], scale.red[3]),
        foreground: lightDark(scale.gray[0], scale.gray[0]),
        content: "^M",
      },
    },
    {
      scope: "message.error",
      settings: {
        foreground: lightDark(scale.red[7], scale.red[2])
      },
    },
    {
      scope: "string variable",
      settings: {
        foreground: lightDark(scale.blue[6], scale.blue[2])
      },
    },
    {
      scope: ["source.regexp", "string.regexp"],
      settings: {
        foreground: lightDark(scale.blue[8], scale.blue[1])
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
        foreground: lightDark(scale.blue[8], scale.blue[1])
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
        foreground: lightDark(scale.blue[6], scale.blue[2])
      },
    },
    {
      scope: "support.variable",
      settings: {
        foreground: lightDark(scale.blue[6], scale.blue[2])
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
        foreground: lightDark(scale.blue[6], scale.blue[2])
      },
    },
    {
      scope: "punctuation.definition.list.begin.markdown",
      settings: {
        foreground: lightDark(scale.orange[6], scale.orange[2])
      },
    },
    {
      scope: ["markup.heading", "markup.heading entity.name"],
      settings: {
        fontStyle: "bold",
        foreground: lightDark(scale.blue[6], scale.blue[2])
      },
    },
    {
      scope: "markup.quote",
      settings: {
        foreground: lightDark(scale.green[6], scale.green[1])
      },
    },
    {
      scope: "markup.italic",
      settings: {
        fontStyle: "italic",
        foreground: color("fgColor-default"),
      },
    },
    {
      scope: "markup.bold",
      settings: {
        fontStyle: "bold",
        foreground: color("fgColor-default"),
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
        foreground: lightDark(scale.blue[6], scale.blue[2])
      },
    },
    {
      scope: [
        "markup.deleted",
        "meta.diff.header.from-file",
        "punctuation.definition.deleted",
      ],
      settings: {
        background: lightDark(scale.red[0], scale.red[9]),
        foreground: lightDark(scale.red[7], scale.red[2])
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
        background: lightDark(scale.green[0], scale.green[9]),
        foreground: lightDark(scale.green[6], scale.green[1])
      },
    },
    {
      scope: ["markup.changed", "punctuation.definition.changed"],
      settings: {
        background: lightDark(scale.orange[1], scale.orange[8]),
        foreground: lightDark(scale.orange[6], scale.orange[2])
      },
    },
    {
      scope: ["markup.ignored", "markup.untracked"],
      settings: {
        foreground: lightDark(scale.gray[1], scale.gray[8]),
        background: lightDark(scale.blue[6], scale.blue[2])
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
        foreground: lightDark(scale.blue[6], scale.blue[2])
      },
    },
    {
      scope: "meta.separator",
      settings: {
        fontStyle: "bold",
        foreground: lightDark(scale.blue[6], scale.blue[2])
      },
    },
    {
      scope: "meta.output",
      settings: {
        foreground: lightDark(scale.blue[6], scale.blue[2])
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
        foreground: lightDark(scale.red[7], scale.red[2])
      },
    },
    {
      scope: ["constant.other.reference.link", "string.other.link"],
      settings: {
        foreground: lightDark(scale.blue[8], scale.blue[1]),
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

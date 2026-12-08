const chroma = require("chroma-js");
const { getColors } = require("./colors");

// Choosing colors from primer/primitives
// There are multiple ways to define what color is used:

// 1. Global variable
//    e.g. "textLink.foreground": color("fgColor-default"),
// 2. Color scale
//    e.g. "textLink.foreground": scale.blue[5],
// 3. Per theme. Useful when a certain theme needs an exception
//    e.g. "textLink.foreground": themes({ light: scale.blue[5], light_high_contrast: scale.blue[5], light_colorblind: scale.blue[5], dark: scale.blue[2], dark_high_contrast: scale.blue[3], dark_colorblind: scale.blue[2], dark_dimmed: scale.blue[3] }),

function getTheme({ theme, name }) {

  const themes = (options) => options[theme]; // Usage: themes({ light: "lightblue", light_high_contrast: "lightblue", light_colorblind: "lightblue", dark: "darkblue", dark_high_contrast: "darkblue", dark_colorblind: "darkblue", dark_dimmed: "royalblue" })
  const { color, scale } = getColors(theme); // Usage: scale.blue[6]

  // The dimmed accent token falls below 4.5:1 against the editor background.
  const accentForeground = theme === "dark_dimmed" ? scale.blue[3] : color("fgColor-accent");

  const onlyDark = (color) => {
    return themes({ dark: color, dark_high_contrast: color, dark_colorblind: color, dark_dimmed: color })
  }

  const onlyHighContrast = (color) => {
    return themes({ light_high_contrast: color, dark_high_contrast: color })
  }

  const onlyDarkHighContrast = (color) => {
    return themes({ dark_high_contrast: color })
  }

  const lightDark = (light, dark) => {
    return themes({ light: light, light_high_contrast: light, light_colorblind: light, dark: dark, dark_high_contrast: dark, dark_colorblind: dark, dark_dimmed: dark })
  }

  const alpha = (color, alpha) => {
    return chroma(color).alpha(alpha).hex()
  }

  return {
    name: name,
    colors: {
      focusBorder          : color("focus-outline-color"),
      foreground           : color("fgColor-default"),
      descriptionForeground: color("fgColor-muted"),
      errorForeground      : color("fgColor-danger"),

      "textLink.foreground"      : accentForeground,
      "textLink.activeForeground": accentForeground,
      "textBlockQuote.background": color("bgColor-inset"),
      "textBlockQuote.border"    : color("borderColor-default"),
      "textCodeBlock.background" : color("control-transparent-bgColor-active"),
      "textPreformat.foreground" : color("fgColor-muted"),
      "textPreformat.background" : color("control-transparent-bgColor-active"),
      "textSeparator.foreground" : color("borderColor-muted"),

      "icon.foreground"           : color("fgColor-muted"),
      "keybindingLabel.foreground": color("fgColor-default"),

      "button.background"     : color("button-primary-bgColor-rest"),
      "button.foreground"     : color("button-primary-fgColor-rest"),
      "button.hoverBackground": color("button-primary-bgColor-hover"),

      "button.secondaryBackground"     : color("button-default-bgColor-active"),
      "button.secondaryForeground"     : color("button-default-fgColor-rest"),
      "button.secondaryHoverBackground": color("button-default-bgColor-hover"),

      "checkbox.background": color("bgColor-muted"),
      "checkbox.border"    : color("borderColor-default"),

      "dropdown.background"    : color("overlay-bgColor"),
      "dropdown.border"        : color("borderColor-default"),
      "dropdown.foreground"    : color("fgColor-default"),
      "dropdown.listBackground": color("overlay-bgColor"),

      "input.background"           : color("bgColor-default"),
      "input.border"               : color("borderColor-default"),
      "input.foreground"           : color("fgColor-default"),
      "input.placeholderForeground": color("control-fgColor-placeholder"),

      "badge.foreground": color("fgColor-onEmphasis"),
      "badge.background": color("bgColor-accent-emphasis"),

      "progressBar.background": color("bgColor-accent-emphasis"),

      "titleBar.activeForeground"  : color("fgColor-muted"),
      "titleBar.activeBackground"  : color("bgColor-default"),
      "titleBar.inactiveForeground": color("fgColor-muted"),
      "titleBar.inactiveBackground": color("bgColor-inset"),
      "titleBar.border"            : color("borderColor-default"),

      "activityBar.foreground"        : color("fgColor-default"),
      "activityBar.inactiveForeground": color("fgColor-muted"),
      "activityBar.background"        : color("bgColor-default"),
      "activityBarBadge.foreground"   : color("fgColor-onEmphasis"),
      "activityBarBadge.background"   : color("bgColor-accent-emphasis"),
      "activityBar.activeBorder"      : color("underlineNav-borderColor-active"),
      "activityBar.border"            : color("borderColor-default"),

      "sideBar.foreground"             : color("fgColor-default"),
      "sideBar.background"             : color("bgColor-inset"),
      "sideBar.border"                 : color("borderColor-default"),
      "sideBarTitle.foreground"        : color("fgColor-default"),
      "sideBarSectionHeader.foreground": color("fgColor-default"),
      "sideBarSectionHeader.background": color("bgColor-inset"),
      "sideBarSectionHeader.border"    : color("borderColor-default"),

      "list.hoverForeground"            : color("fgColor-default"),
      "list.inactiveSelectionForeground": color("fgColor-default"),
      "list.activeSelectionForeground"  : color("fgColor-default"),
      "list.hoverBackground"            : color("control-transparent-bgColor-hover"),
      "list.inactiveSelectionBackground": color("control-transparent-bgColor-active"),
      "list.activeSelectionBackground"  : color("control-transparent-bgColor-active"),
      "list.focusForeground"            : color("fgColor-default"),
      "list.focusBackground"            : color("bgColor-accent-muted"),
      "list.inactiveFocusBackground"    : color("bgColor-accent-muted"),
      "list.highlightForeground"        : accentForeground,

      "tree.indentGuidesStroke": color("borderColor-muted"),

      "notificationCenterHeader.foreground": color("fgColor-muted"),
      "notificationCenterHeader.background": color("bgColor-muted"),
      "notifications.foreground"           : color("fgColor-default"),
      "notifications.background"           : color("overlay-bgColor"),
      "notifications.border"               : color("borderColor-default"),
      "notificationsErrorIcon.foreground"  : color("fgColor-danger"),
      "notificationsWarningIcon.foreground": color("fgColor-attention"),
      "notificationsInfoIcon.foreground"   : accentForeground,

      "pickerGroup.border"    : color("borderColor-default"),
      "pickerGroup.foreground": color("fgColor-muted"),
      "quickInput.background" : color("overlay-bgColor"),
      "quickInput.foreground" : color("fgColor-default"),

      "statusBar.foreground"             : color("fgColor-muted"),
      "statusBar.background"             : color("bgColor-default"),
      "statusBar.border"                 : color("borderColor-default"),
      "statusBar.focusBorder"            : color("focus-outline-color"),
      "statusBar.noFolderBackground"     : color("bgColor-default"),
      "statusBar.debuggingForeground"    : color("fgColor-onEmphasis"),
      "statusBar.debuggingBackground"    : color("bgColor-danger-emphasis"),
      "statusBarItem.prominentBackground": color("control-transparent-bgColor-active"),
      "statusBarItem.remoteForeground"   : color("fgColor-default"),
      "statusBarItem.remoteBackground"   : lightDark(scale.gray[1], scale.gray[6]),
      "statusBarItem.hoverBackground"    : alpha(color("fgColor-default"), 0.08),
      "statusBarItem.activeBackground"   : alpha(color("fgColor-default"), 0.12),
      "statusBarItem.focusBorder"        : color("focus-outline-color"),

      "editorGroupHeader.tabsBackground": color("bgColor-inset"),
      "editorGroupHeader.tabsBorder"    : color("borderColor-default"),
      "editorGroup.border"              : color("borderColor-default"),

      "tab.activeForeground"        : color("fgColor-default"),
      "tab.inactiveForeground"      : color("fgColor-muted"),
      "tab.inactiveBackground"      : color("bgColor-inset"),
      "tab.activeBackground"        : color("bgColor-default"),
      "tab.hoverBackground"         : color("bgColor-default"),
      "tab.unfocusedHoverBackground": color("control-transparent-bgColor-hover"),
      "tab.border"                  : color("borderColor-default"),
      "tab.unfocusedActiveBorderTop": color("borderColor-default"),
      "tab.activeBorder"            : color("bgColor-default"),
      "tab.unfocusedActiveBorder"   : color("bgColor-default"),
      "tab.activeBorderTop"         : color("underlineNav-borderColor-active"),

      "breadcrumb.foreground"               : color("fgColor-muted"),
      "breadcrumb.focusForeground"          : color("fgColor-default"),
      "breadcrumb.activeSelectionForeground": color("fgColor-muted"),
      "breadcrumbPicker.background"         : color("overlay-bgColor"),

      "editor.foreground"                 : color("fgColor-default"),
      "editor.background"                 : color("bgColor-default"),
      "editorWidget.background"           : color("overlay-bgColor"),
      "editor.foldBackground"             : alpha(color("bgColor-neutral-emphasis"), 0.1),
      "editor.lineHighlightBackground"    : color("codeMirror-activeline-bgColor"),
      "editor.lineHighlightBorder"        : onlyDarkHighContrast(accentForeground),
      "editorLineNumber.foreground"       : color("codeMirror-lineNumber-fgColor"),
      "editorLineNumber.activeForeground" : color("fgColor-default"),
      "editorIndentGuide.background"      : alpha(color("fgColor-default"), 0.12),
      "editorIndentGuide.activeBackground": alpha(color("fgColor-default"), 0.24),
      "editorWhitespace.foreground"       : lightDark( scale.gray[3], scale.gray[5]),
      "editorCursor.foreground"           : accentForeground,

      "editor.findMatchBackground"            : color("bgColor-attention-emphasis"),
      "editor.findMatchHighlightBackground"   : alpha(scale.yellow[1], 0.5),
      "editor.linkedEditingBackground"        : alpha(accentForeground, 0.07),
      "editor.inactiveSelectionBackground"    : alpha(accentForeground, 0.07),
      "editor.selectionBackground"            : alpha(accentForeground, 0.2),
      "editor.selectionHighlightBackground"   : alpha(scale.green[3], 0.25),
      "editor.wordHighlightBackground"        : alpha(color("control-transparent-bgColor-hover"), 0.5),
      "editor.wordHighlightBorder"            : alpha(color("control-transparent-bgColor-active"), 0.6),
      "editor.wordHighlightStrongBackground"  : alpha(color("control-transparent-bgColor-active"), 0.3),
      "editor.wordHighlightStrongBorder"      : alpha(color("control-transparent-bgColor-active"), 0.6),
      "editorBracketMatch.background"         : alpha(scale.green[3], 0.25),
      "editorBracketMatch.border"             : alpha(scale.green[3], 0.6),
      // text selection for High Contrast themes
      "editor.selectionForeground"            : onlyHighContrast(color("fgColor-onEmphasis")),
      "editor.selectionBackground"            : onlyHighContrast(color("bgColor-emphasis")),
      "editor.inactiveSelectionBackground"    : onlyHighContrast(color("bgColor-neutral-emphasis")),

      "editorInlayHint.background": alpha(scale.gray[3], 0.2),
      "editorInlayHint.foreground": color("fgColor-muted"),
      "editorInlayHint.typeBackground": alpha(scale.gray[3], 0.2),
      "editorInlayHint.typeForeground": color("fgColor-muted"),
      "editorInlayHint.paramBackground": alpha(scale.gray[3], 0.2),
      "editorInlayHint.paramForeground": color("fgColor-muted"),

      "editorGutter.modifiedBackground": color("borderColor-attention-muted"),
      "editorGutter.addedBackground"   : color("borderColor-success-muted"),
      "editorGutter.deletedBackground" : color("borderColor-danger-muted"),

      "diffEditor.insertedLineBackground": lightDark(alpha(scale.green[1], 0.3), alpha(scale.green[5], 0.15)),
      "diffEditor.insertedTextBackground": lightDark(alpha(scale.green[2], 0.5), alpha(scale.green[3], 0.3)),
      "diffEditor.removedLineBackground" : lightDark(alpha(scale.red[1], 0.3), alpha(scale.red[5], 0.15)),
      "diffEditor.removedTextBackground" : lightDark(alpha(scale.red[3], 0.4), alpha(scale.red[3], 0.3)),

      "scrollbar.shadow"                  : alpha(scale.gray[5], 0.2),
      "scrollbarSlider.background"        : lightDark(alpha(scale.gray[4], 0.2), alpha(scale.gray[3], 0.2)),
      "scrollbarSlider.hoverBackground"   : lightDark(alpha(scale.gray[4], 0.24), alpha(scale.gray[3], 0.24)),
      "scrollbarSlider.activeBackground"  : lightDark(alpha(scale.gray[4], 0.28), alpha(scale.gray[3], 0.28)),
      "editorOverviewRuler.border"        : lightDark(scale.white, scale.black),

      "minimapSlider.background"          : lightDark(alpha(scale.gray[4], 0.2), alpha(scale.gray[3], 0.2)),
      "minimapSlider.hoverBackground"     : lightDark(alpha(scale.gray[4], 0.24), alpha(scale.gray[3], 0.24)),
      "minimapSlider.activeBackground"    : lightDark(alpha(scale.gray[4], 0.28), alpha(scale.gray[3], 0.28)),

      "panel.background"               : color("bgColor-inset"),
      "panel.border"                   : color("borderColor-default"),
      "panelTitle.activeBorder"        : color("underlineNav-borderColor-active"),
      "panelTitle.activeForeground"    : color("fgColor-default"),
      "panelTitle.inactiveForeground"  : color("fgColor-muted"),
      "panelInput.border"              : color("borderColor-default"),

      "debugIcon.breakpointForeground": color("fgColor-danger"),

      "debugConsole.infoForeground": lightDark( scale.gray[6], scale.gray[3]),
      "debugConsole.warningForeground": lightDark( scale.yellow[6], scale.yellow[3]),
      "debugConsole.errorForeground": lightDark( scale.red[5], scale.red[2]),
      "debugConsole.sourceForeground": lightDark( scale.yellow[5], scale.yellow[2]),
      "debugConsoleInputIcon.foreground": lightDark( scale.purple[6], scale.purple[3]),

      "debugTokenExpression.name": lightDark(scale.blue[6], scale.blue[2]),
      "debugTokenExpression.value": lightDark(scale.blue[8], scale.blue[1]),
      "debugTokenExpression.string": lightDark(scale.blue[8], scale.blue[1]),
      "debugTokenExpression.boolean": lightDark( scale.green[6], scale.green[2]),
      "debugTokenExpression.number": lightDark( scale.green[6], scale.green[2]),
      "debugTokenExpression.error": lightDark( scale.red[6], scale.red[2]),

      "symbolIcon.arrayForeground": lightDark( scale.orange[6], scale.orange[3]),
      "symbolIcon.booleanForeground": lightDark( scale.blue[6], scale.blue[3]),
      "symbolIcon.classForeground": lightDark( scale.orange[6], scale.orange[3]),
      "symbolIcon.colorForeground": lightDark( scale.blue[8], scale.blue[2]),
      "symbolIcon.constructorForeground": lightDark( scale.purple[8], scale.purple[2]),
      "symbolIcon.enumeratorForeground": lightDark( scale.orange[6], scale.orange[3]),
      "symbolIcon.enumeratorMemberForeground": lightDark( scale.blue[6], scale.blue[3]),
      "symbolIcon.eventForeground": lightDark( scale.gray[6], scale.gray[4]),
      "symbolIcon.fieldForeground": lightDark( scale.orange[6], scale.orange[3]),
      "symbolIcon.fileForeground": lightDark( scale.yellow[6], scale.yellow[3]),
      "symbolIcon.folderForeground": lightDark( scale.yellow[6], scale.yellow[3]),
      "symbolIcon.functionForeground": lightDark( scale.purple[6], scale.purple[3]),
      "symbolIcon.interfaceForeground": lightDark( scale.orange[6], scale.orange[3]),
      "symbolIcon.keyForeground": lightDark( scale.blue[6], scale.blue[3]),
      "symbolIcon.keywordForeground": lightDark( scale.red[6], scale.red[3]),
      "symbolIcon.methodForeground": lightDark( scale.purple[6], scale.purple[3]),
      "symbolIcon.moduleForeground": lightDark( scale.red[6], scale.red[3]),
      "symbolIcon.namespaceForeground": lightDark( scale.red[6], scale.red[3]),
      "symbolIcon.nullForeground": lightDark( scale.blue[6], scale.blue[3]),
      "symbolIcon.numberForeground": lightDark( scale.green[6], scale.green[3]),
      "symbolIcon.objectForeground": lightDark( scale.orange[6], scale.orange[3]),
      "symbolIcon.operatorForeground": lightDark( scale.blue[8], scale.blue[2]),
      "symbolIcon.packageForeground": lightDark( scale.orange[6], scale.orange[3]),
      "symbolIcon.propertyForeground": lightDark( scale.orange[6], scale.orange[3]),
      "symbolIcon.referenceForeground": lightDark( scale.blue[6], scale.blue[3]),
      "symbolIcon.snippetForeground": lightDark( scale.blue[6], scale.blue[3]),
      "symbolIcon.stringForeground": lightDark( scale.blue[8], scale.blue[2]),
      "symbolIcon.structForeground": lightDark( scale.orange[6], scale.orange[3]),
      "symbolIcon.textForeground": lightDark( scale.blue[8], scale.blue[2]),
      "symbolIcon.typeParameterForeground": lightDark( scale.blue[8], scale.blue[2]),
      "symbolIcon.unitForeground": lightDark( scale.blue[6], scale.blue[3]),
      "symbolIcon.variableForeground": lightDark( scale.orange[6], scale.orange[3]),
      "symbolIcon.constantForeground": lightDark( scale.green[6], scale.green[2]),

      "terminal.foreground": color("fgColor-default"),
      'terminal.ansiBlack': color("ansi-black"),
      'terminal.ansiRed': color("ansi-red"),
      'terminal.ansiGreen': color("ansi-green"),
      'terminal.ansiYellow': color("ansi-yellow"),
      'terminal.ansiBlue': color("ansi-blue"),
      'terminal.ansiMagenta': color("ansi-magenta"),
      'terminal.ansiCyan': color("ansi-cyan"),
      'terminal.ansiWhite': color("ansi-white"),
      'terminal.ansiBrightBlack': color("ansi-blackBright"),
      'terminal.ansiBrightRed': color("ansi-redBright"),
      'terminal.ansiBrightGreen': color("ansi-greenBright"),
      'terminal.ansiBrightYellow': color("ansi-yellowBright"),
      'terminal.ansiBrightBlue': color("ansi-blueBright"),
      'terminal.ansiBrightMagenta': color("ansi-magentaBright"),
      'terminal.ansiBrightCyan': color("ansi-cyanBright"),
      'terminal.ansiBrightWhite': color("ansi-whiteBright"),

      "editorBracketHighlight.foreground1": lightDark(scale.blue[5], scale.blue[2]),
      "editorBracketHighlight.foreground2": lightDark(scale.green[5], scale.green[2]),
      "editorBracketHighlight.foreground3": lightDark(scale.yellow[5], scale.yellow[2]),
      "editorBracketHighlight.foreground4": lightDark(scale.red[5], scale.red[2]),
      "editorBracketHighlight.foreground5": lightDark(scale.pink[5], scale.pink[2]),
      "editorBracketHighlight.foreground6": lightDark(scale.purple[5], scale.purple[2]),
      "editorBracketHighlight.unexpectedBracket.foreground": color("fgColor-muted"), // gray

      "gitDecoration.addedResourceForeground"      : color("fgColor-success"),
      "gitDecoration.modifiedResourceForeground"   : color("fgColor-attention"),
      "gitDecoration.deletedResourceForeground"    : color("fgColor-danger"),
      "gitDecoration.untrackedResourceForeground"  : color("fgColor-success"),
      "gitDecoration.ignoredResourceForeground"    : color("fgColor-disabled"),
      "gitDecoration.conflictingResourceForeground": color("fgColor-severe"),
      "gitDecoration.submoduleResourceForeground"  : color("fgColor-muted"),

      "debugToolBar.background"                    : color("overlay-bgColor"),
      "editor.stackFrameHighlightBackground"       : color("borderColor-attention-muted"),
      "editor.focusedStackFrameHighlightBackground": color("borderColor-success-muted"),

      "peekViewEditor.matchHighlightBackground": onlyDark(color("borderColor-attention-muted")),
      "peekViewResult.matchHighlightBackground": onlyDark(color("borderColor-attention-muted")),
      "peekViewEditor.background"              : onlyDark(color("control-transparent-bgColor-hover")),
      "peekViewResult.background"              : onlyDark(scale.gray[9]),

      "settings.headerForeground"        : color("fgColor-default"),
      "settings.modifiedItemIndicator"   : color("borderColor-attention-muted"),
      "welcomePage.buttonBackground"     : color("button-default-bgColor-rest"),
      "welcomePage.buttonHoverBackground": color("button-default-bgColor-hover"),
    },
    semanticHighlighting: true,
    tokenColors: [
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
    ],
  };
}

module.exports = getTheme;

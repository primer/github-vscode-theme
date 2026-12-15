// Theme UI colors mapping
// Loosely grouped and sorted by foreground > background > border.

function getUIColors({ color, scale, themes, onlyDark, onlyHighContrast, onlyDarkHighContrast, lightDark, alpha, accentForeground }) {
  return {
    focusBorder          : color("focus-outline-color"),
    foreground           : color("fgColor-default"),
    descriptionForeground: color("fgColor-muted"),
    errorForeground      : color("fgColor-danger"),

    // Layout

    "surface.foreground": color("fgColor-default"),
    "surface.background": color("bgColor-default"),
    "surface.border"    : color("borderColor-muted"),

    "titleBar.activeForeground"  : color("fgColor-muted"),
    "titleBar.inactiveForeground": color("fgColor-muted"),
    "titleBar.activeBackground"  : color("bgColor-default"),
    "titleBar.inactiveBackground": color("bgColor-inset"),
    "titleBar.border"            : color("borderColor-default"),

    "activityBar.foreground"        : color("fgColor-default"),
    "activityBar.inactiveForeground": color("fgColor-muted"),
    "activityBar.background"        : color("bgColor-default"),
    "activityBar.border"            : color("borderColor-default"),
    "activityBar.activeBorder"      : color("underlineNav-borderColor-active"),
    "activityBarBadge.foreground"   : color("fgColor-onEmphasis"),
    "activityBarBadge.background"   : color("bgColor-accent-emphasis"),

    "modernActivityBar.background"          : color("bgColor-inset"),
    "modernActivityBar.inactiveBackground"  : color("bgColor-inset"),
    "modernActivityBar.border"              : color("borderColor-muted"),
    "modernActivityBarItem.activeForeground": color("fgColor-default"),
    "modernActivityBarItem.hoverForeground" : color("fgColor-default"),
    "modernActivityBarItem.activeBackground": color("control-bgColor-selected"),
    "modernActivityBarItem.hoverBackground" : color("control-bgColor-hover"),

    // (Gap when Layout Density: Default)
    "modernSash.gripForeground"       : color("fgColor-muted"),
    "modernUI.shellBackground"        : color("bgColor-default"),
    "modernUI.inactiveShellBackground": color("bgColor-default"),

    "sideBar.foreground"              : color("fgColor-default"),
    "sideBar.background"              : color("bgColor-inset"),
    "sideBar.border"                  : color("borderColor-muted"),
    "modernSideBar.foreground"        : color("fgColor-default"),
    "modernSideBar.background"        : color("bgColor-inset"),
    "modernSideBar.border"            : color("borderColor-muted"),
    "sideBarTitle.foreground"         : color("fgColor-default"),
    "sideBarTitle.connectedTabsBorder": color("borderColor-muted"),
    "sideBarSectionHeader.foreground" : color("fgColor-default"),
    "sideBarSectionHeader.background" : color("bgColor-inset"),
    "sideBarSectionHeader.border"     : color("borderColor-default"),

    "statusBar.foreground"             : color("fgColor-muted"),
    "statusBar.background"             : color("bgColor-default"),
    "statusBar.border"                 : color("borderColor-muted"),
    "statusBar.inactiveBackground"     : color("bgColor-default"),
    "statusBar.noFolderBackground"     : color("bgColor-default"),
    "statusBar.debuggingForeground"    : color("fgColor-onEmphasis"),
    "statusBar.debuggingBackground"    : color("bgColor-danger-emphasis"),
    "statusBar.focusBorder"            : color("focus-outline-color"),
    "statusBarItem.prominentBackground": color("control-transparent-bgColor-active"),
    "statusBarItem.remoteForeground"   : color("fgColor-default"),
    "statusBarItem.remoteBackground"   : lightDark(scale.gray[1], scale.gray[6]),
    "statusBarItem.hoverBackground"    : alpha(color("fgColor-default"), 0.08),
    "statusBarItem.activeBackground"   : alpha(color("fgColor-default"), 0.12),
    "statusBarItem.focusBorder"        : color("focus-outline-color"),

    // Tabs

    "tab.activeForeground"        : color("fgColor-default"),
    "tab.inactiveForeground"      : color("fgColor-muted"),
    "tab.inactiveBackground"      : color("bgColor-inset"),
    "tab.activeBackground"        : color("bgColor-default"),
    "tab.hoverBackground"         : color("bgColor-default"),
    "tab.unfocusedHoverBackground": color("control-transparent-bgColor-hover"),
    "tab.border"                  : color("borderColor-default"),
    "tab.activeBorder"            : color("bgColor-default"),
    "tab.activeBorderTop"         : color("underlineNav-borderColor-active"),
    "tab.unfocusedActiveBorder"   : color("bgColor-default"),
    "tab.unfocusedActiveBorderTop": color("borderColor-default"),

    "modernTab.activeBackground": color("bgColor-default"),
    "modernTab.activeForeground": color("fgColor-default"),
    "modernTab.hoverBackground" : color("control-bgColor-hover"),
    "modernTab.hoverForeground" : color("fgColor-default"),

    "modernEditorTab.activeForeground"         : color("fgColor-default"),
    "modernEditorTab.hoverForeground"          : color("fgColor-default"),
    "modernEditorTab.activeBackground"         : color("bgColor-default"),
    "modernEditorTab.activeHoverBackground"    : color("control-bgColor-hover"),
    "modernEditorTab.hoverBackground"          : color("control-bgColor-hover"),
    "modernEditorTab.inactiveBackground"       : color("bgColor-inset"),

    // Action backgrounds must be opaque to hide the label beneath unreserved actions.
    "modernEditorTab.activeActionBackground"     : color("bgColor-default"),
    "modernEditorTab.hoverActionBackground"      : color("control-bgColor-hover"),
    "modernEditorTab.activeHoverActionBackground": color("control-bgColor-hover"),
    "modernEditorTab.selectedActionBackground"   : color("control-bgColor-selected"),

    "breadcrumb.foreground"               : color("fgColor-muted"),
    "breadcrumb.focusForeground"          : color("fgColor-default"),
    "breadcrumb.activeSelectionForeground": color("fgColor-muted"),
    "breadcrumbPicker.background"         : color("overlay-bgColor"),

    // Editor

    "editor.foreground"                 : color("fgColor-default"),
    "editor.background"                 : color("bgColor-default"),
    "editor.border"                     : color("borderColor-muted"),
    "editor.foldBackground"             : alpha(color("bgColor-neutral-emphasis"), 0.1),
    "editorLineNumber.foreground"       : color("codeMirror-lineNumber-fgColor"),
    "editorLineNumber.activeForeground" : color("fgColor-default"),
    "editorIndentGuide.background"      : alpha(color("fgColor-default"), 0.12),
    "editorIndentGuide.activeBackground": alpha(color("fgColor-default"), 0.24),
    "editorCursor.foreground"           : accentForeground,
    "editorWhitespace.foreground"       : lightDark( scale.gray[3], scale.gray[5]),
    "editorWidget.background"           : color("overlay-bgColor"),

    "editor.lineHighlightBackground"        : color("codeMirror-activeline-bgColor"),
    "editor.lineHighlightBorder"            : onlyDarkHighContrast(accentForeground),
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

    "editor.stackFrameHighlightBackground"       : color("borderColor-attention-muted"),
    "editor.focusedStackFrameHighlightBackground": color("borderColor-success-muted"),

    "editorInlayHint.foreground": color("fgColor-muted"),
    "editorInlayHint.background": alpha(scale.gray[3], 0.2),
    "editorInlayHint.typeForeground": color("fgColor-muted"),
    "editorInlayHint.typeBackground": alpha(scale.gray[3], 0.2),
    "editorInlayHint.paramForeground": color("fgColor-muted"),
    "editorInlayHint.paramBackground": alpha(scale.gray[3], 0.2),

    "editorGutter.addedBackground"   : color("borderColor-success-muted"),
    "editorGutter.deletedBackground" : color("borderColor-danger-muted"),
    "editorGutter.modifiedBackground": color("borderColor-attention-muted"),

    "editorGroupHeader.tabsBackground"         : color("bgColor-inset"),
    "editorGroupHeader.connectedTabsBackground": color("bgColor-inset"),
    "editorGroupHeader.tabsBorder"             : color("borderColor-default"),
    "editorGroup.border"                       : color("borderColor-default"),

    "editorOverviewRuler.border"        : lightDark(scale.white, scale.black),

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

    "diffEditor.insertedLineBackground": lightDark(alpha(scale.green[1], 0.3), alpha(scale.green[5], 0.15)),
    "diffEditor.insertedTextBackground": lightDark(alpha(scale.green[2], 0.5), alpha(scale.green[3], 0.3)),
    "diffEditor.removedLineBackground" : lightDark(alpha(scale.red[1], 0.3), alpha(scale.red[5], 0.15)),
    "diffEditor.removedTextBackground" : lightDark(alpha(scale.red[3], 0.4), alpha(scale.red[3], 0.3)),

    "peekViewEditor.matchHighlightBackground": onlyDark(color("borderColor-attention-muted")),
    "peekViewResult.matchHighlightBackground": onlyDark(color("borderColor-attention-muted")),
    "peekViewEditor.background"              : onlyDark(color("control-transparent-bgColor-hover")),
    "peekViewResult.background"              : onlyDark(scale.gray[9]),

    "tree.indentGuidesStroke": color("borderColor-muted"),

    // Components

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

    "notifications.foreground"           : color("fgColor-default"),
    "notifications.background"           : color("overlay-bgColor"),
    "notifications.border"               : color("borderColor-default"),
    "notificationCenterHeader.foreground": color("fgColor-muted"),
    "notificationCenterHeader.background": color("bgColor-muted"),
    "notificationsErrorIcon.foreground"  : color("fgColor-danger"),
    "notificationsWarningIcon.foreground": color("fgColor-attention"),
    "notificationsInfoIcon.foreground"   : accentForeground,

    "pickerGroup.foreground": color("fgColor-muted"),
    "pickerGroup.border"    : color("borderColor-default"),

    "quickInput.foreground" : color("fgColor-default"),
    "quickInput.background" : color("overlay-bgColor"),

    // Controls

    "textLink.foreground"      : accentForeground,
    "textLink.activeForeground": accentForeground,
    "textBlockQuote.background": color("bgColor-inset"),
    "textBlockQuote.border"    : color("borderColor-default"),
    "textPreformat.foreground" : color("fgColor-muted"),
    "textPreformat.background" : color("control-transparent-bgColor-active"),
    "textCodeBlock.background" : color("control-transparent-bgColor-active"),
    "textSeparator.foreground" : color("borderColor-muted"),

    "icon.foreground"           : color("fgColor-muted"),
    "keybindingLabel.foreground": color("fgColor-default"),

    "button.foreground"     : color("button-primary-fgColor-rest"),
    "button.background"     : color("button-primary-bgColor-rest"),
    "button.hoverBackground": color("button-primary-bgColor-hover"),

    "button.secondaryForeground"     : color("button-default-fgColor-rest"),
    "button.secondaryBackground"     : color("button-default-bgColor-active"),
    "button.secondaryHoverBackground": color("button-default-bgColor-hover"),

    "checkbox.background": color("bgColor-muted"),
    "checkbox.border"    : color("borderColor-default"),

    "dropdown.foreground"    : color("fgColor-default"),
    "dropdown.background"    : color("overlay-bgColor"),
    "dropdown.listBackground": color("overlay-bgColor"),
    "dropdown.border"        : color("borderColor-default"),

    "input.foreground"           : color("fgColor-default"),
    "input.placeholderForeground": color("control-fgColor-placeholder"),
    "input.background"           : color("bgColor-default"),
    "input.border"               : color("borderColor-default"),

    "badge.foreground": color("fgColor-onEmphasis"),
    "badge.background": color("bgColor-accent-emphasis"),

    "progressBar.background": color("bgColor-accent-emphasis"),

    "scrollbarSlider.background"        : lightDark(alpha(scale.gray[4], 0.2), alpha(scale.gray[3], 0.2)),
    "scrollbarSlider.hoverBackground"   : lightDark(alpha(scale.gray[4], 0.24), alpha(scale.gray[3], 0.24)),
    "scrollbarSlider.activeBackground"  : lightDark(alpha(scale.gray[4], 0.28), alpha(scale.gray[3], 0.28)),
    "scrollbar.shadow"                  : alpha(scale.gray[5], 0.2),

    "minimapSlider.background"          : lightDark(alpha(scale.gray[4], 0.2), alpha(scale.gray[3], 0.2)),
    "minimapSlider.hoverBackground"     : lightDark(alpha(scale.gray[4], 0.24), alpha(scale.gray[3], 0.24)),
    "minimapSlider.activeBackground"    : lightDark(alpha(scale.gray[4], 0.28), alpha(scale.gray[3], 0.28)),

    "panel.background"               : color("bgColor-default"),
    "panel.border"                   : color("borderColor-muted"),
    "modernPanel.border"             : color("borderColor-muted"),
    "panelTitle.inactiveForeground"  : color("fgColor-muted"),
    "panelTitle.activeForeground"    : color("fgColor-default"),
    "panelTitle.activeBorder"        : color("underlineNav-borderColor-active"),
    "panelTitle.connectedTabsBorder" : color("borderColor-muted"),
    "panelInput.border"              : color("borderColor-default"),

    // Debug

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

    "debugIcon.breakpointForeground": color("fgColor-danger"),
    "debugToolBar.background"       : color("overlay-bgColor"),

    // Icons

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

    // Terminal

    "terminal.foreground": color("fgColor-default"),
    'terminal.ansiBlack':
      themes({
        dark: scale.gray[4],
        dark_dimmed: scale.gray[4],
        dark_high_contrast: scale.gray[3],
      }) ?? color("ansi-black"),
    'terminal.ansiBrightBlack':
      themes({
        dark: scale.gray[3],
        dark_dimmed: scale.gray[3],
        dark_high_contrast: scale.gray[2],
      }) ?? color("ansi-blackBright"),
    'terminal.ansiWhite':
      themes({
        dark: scale.gray[1],
        dark_dimmed: scale.gray[2],
        dark_high_contrast: scale.gray[1],
      }) ?? color("ansi-white"),
    'terminal.ansiBrightWhite': themes({
        dark: scale.gray[0],
        dark_dimmed: scale.gray[1],
        dark_high_contrast: scale.gray[0],
      }) ?? color("ansi-whiteBright"),
    'terminal.ansiRed': color("ansi-red"),
    'terminal.ansiGreen': color("ansi-green"),
    'terminal.ansiYellow': color("ansi-yellow"),
    'terminal.ansiBlue': color("ansi-blue"),
    'terminal.ansiMagenta': color("ansi-magenta"),
    'terminal.ansiCyan': color("ansi-cyan"),
    'terminal.ansiBrightRed': color("ansi-redBright"),
    'terminal.ansiBrightGreen': color("ansi-greenBright"),
    'terminal.ansiBrightYellow': color("ansi-yellowBright"),
    'terminal.ansiBrightBlue': color("ansi-blueBright"),
    'terminal.ansiBrightMagenta': color("ansi-magentaBright"),
    'terminal.ansiBrightCyan': color("ansi-cyanBright"),

    // Pages

    "settings.headerForeground"        : color("fgColor-default"),
    "settings.modifiedItemIndicator"   : color("borderColor-attention-muted"),

    "welcomePage.buttonBackground"     : color("button-default-bgColor-rest"),
    "welcomePage.buttonHoverBackground": color("button-default-bgColor-hover"),
  };
}

module.exports = getUIColors;

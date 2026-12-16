// Theme UI colors mapping
//
// Grouped by area, then by component. Within a component, keys are sorted by role:
//   foreground > background > border
// and within a role by state:
//   default > hover > active > inactive > other (unfocused variants follow their focused counterpart)
// Variants with their own fg/bg/border set (e.g. `button.secondary*`) get their own block.

function getUIColors({ color, scale, themes, onlyDark, onlyHighContrast, onlyDarkHighContrast, lightDark, alpha, accentForeground }) {
  return {
    // Base

    foreground           : color("fgColor-default"),
    descriptionForeground: color("fgColor-muted"),
    errorForeground      : color("fgColor-danger"),
    "icon.foreground"    : color("fgColor-muted"),
    focusBorder          : color("focus-outline-color"),

    "surface.foreground": color("fgColor-default"),
    "surface.background": color("bgColor-default"),
    "surface.border"    : color("borderColor-muted"),

    // Shell (gap when Layout Density: Default)

    "modernSash.gripForeground"       : color("fgColor-muted"),
    "modernUI.shellBackground"        : color("bgColor-default"),
    "modernUI.inactiveShellBackground": color("bgColor-default"),

    // Title bar

    "titleBar.activeForeground"  : color("fgColor-muted"),
    "titleBar.inactiveForeground": color("fgColor-muted"),
    "titleBar.activeBackground"  : color("bgColor-default"),
    "titleBar.inactiveBackground": color("bgColor-inset"),
    "titleBar.border"            : color("borderColor-default"),

    // Activity bar

    "activityBar.foreground"        : color("fgColor-default"),
    "activityBar.inactiveForeground": color("fgColor-muted"),
    "activityBar.background"        : color("bgColor-default"),
    "activityBar.border"            : color("borderColor-default"),
    "activityBar.activeBorder"      : color("underlineNav-borderColor-active"),

    "activityBarBadge.foreground": color("fgColor-onEmphasis"),
    "activityBarBadge.background": color("bgColor-accent-emphasis"),

    "modernActivityBar.background"        : color("bgColor-inset"),
    "modernActivityBar.inactiveBackground": color("bgColor-inset"),
    "modernActivityBar.border"            : color("borderColor-muted"),

    "modernActivityBarItem.hoverForeground" : color("fgColor-default"),
    "modernActivityBarItem.activeForeground": color("fgColor-default"),
    "modernActivityBarItem.hoverBackground" : color("control-bgColor-hover"),
    "modernActivityBarItem.activeBackground": color("control-bgColor-selected"),

    // Side bar

    "sideBar.foreground": color("fgColor-default"),
    "sideBar.background": color("bgColor-inset"),
    "sideBar.border"    : color("borderColor-muted"),

    "modernSideBar.foreground": color("fgColor-default"),
    "modernSideBar.background": color("bgColor-inset"),
    "modernSideBar.border"    : color("borderColor-muted"),

    "sideBarTitle.foreground"         : color("fgColor-default"),
    "sideBarTitle.connectedTabsBorder": color("borderColor-muted"),

    "sideBarSectionHeader.foreground": color("fgColor-default"),
    "sideBarSectionHeader.background": color("bgColor-inset"),
    "sideBarSectionHeader.border"    : color("borderColor-default"),

    // Panel

    "panel.background"  : color("bgColor-default"),
    "panel.border"      : color("borderColor-muted"),
    "modernPanel.border": color("borderColor-muted"),

    "panelTitle.activeForeground"   : color("fgColor-default"),
    "panelTitle.inactiveForeground" : color("fgColor-muted"),
    "panelTitle.activeBorder"       : color("underlineNav-borderColor-active"),
    "panelTitle.connectedTabsBorder": color("borderColor-muted"),

    "panelInput.border": color("borderColor-default"),

    // Status bar

    "statusBar.foreground"         : color("fgColor-muted"),
    "statusBar.background"         : color("bgColor-default"),
    "statusBar.inactiveBackground" : color("bgColor-default"),
    "statusBar.noFolderBackground" : color("bgColor-default"),
    "statusBar.border"             : color("borderColor-muted"),
    "statusBar.focusBorder"        : color("focus-outline-color"),

    "statusBar.debuggingForeground": color("fgColor-onEmphasis"),
    "statusBar.debuggingBackground": color("bgColor-danger-emphasis"),

    "statusBarItem.remoteForeground"   : color("fgColor-default"),
    "statusBarItem.hoverBackground"    : alpha(color("fgColor-default"), 0.08),
    "statusBarItem.activeBackground"   : alpha(color("fgColor-default"), 0.12),
    "statusBarItem.prominentBackground": color("control-transparent-bgColor-active"),
    "statusBarItem.remoteBackground"   : lightDark(scale.gray[1], scale.gray[6]),
    "statusBarItem.focusBorder"        : color("focus-outline-color"),

    // Editor groups & tabs

    "editorGroup.border": color("borderColor-default"),

    "editorGroupHeader.tabsBackground"         : color("bgColor-inset"),
    "editorGroupHeader.connectedTabsBackground": color("bgColor-inset"),
    "editorGroupHeader.tabsBorder"             : color("borderColor-default"),

    "tab.activeForeground"        : color("fgColor-default"),
    "tab.inactiveForeground"      : color("fgColor-muted"),
    "tab.hoverBackground"         : color("bgColor-default"),
    "tab.unfocusedHoverBackground": color("control-transparent-bgColor-hover"),
    "tab.activeBackground"        : color("bgColor-default"),
    "tab.inactiveBackground"      : color("bgColor-inset"),
    "tab.border"                  : color("borderColor-default"),
    "tab.activeBorder"            : color("bgColor-default"),
    "tab.activeBorderTop"         : color("underlineNav-borderColor-active"),
    "tab.unfocusedActiveBorder"   : color("bgColor-default"),
    "tab.unfocusedActiveBorderTop": color("borderColor-default"),

    "modernTab.hoverForeground" : color("fgColor-default"),
    "modernTab.activeForeground": color("fgColor-default"),
    "modernTab.hoverBackground" : color("control-bgColor-hover"),
    "modernTab.activeBackground": color("bgColor-default"),

    "modernEditorTab.hoverForeground"      : color("fgColor-default"),
    "modernEditorTab.activeForeground"     : color("fgColor-default"),
    "modernEditorTab.hoverBackground"      : color("control-bgColor-hover"),
    "modernEditorTab.activeBackground"     : color("bgColor-default"),
    "modernEditorTab.activeHoverBackground": color("control-bgColor-hover"),
    "modernEditorTab.inactiveBackground"   : color("bgColor-inset"),

    // Action backgrounds must be opaque to hide the label beneath unreserved actions.
    "modernEditorTab.hoverActionBackground"      : color("control-bgColor-hover"),
    "modernEditorTab.activeActionBackground"     : color("bgColor-default"),
    "modernEditorTab.activeHoverActionBackground": color("control-bgColor-hover"),
    "modernEditorTab.selectedActionBackground"   : color("control-bgColor-selected"),

    "breadcrumb.foreground"               : color("fgColor-muted"),
    "breadcrumb.focusForeground"          : color("fgColor-default"),
    "breadcrumb.activeSelectionForeground": color("fgColor-muted"),
    "breadcrumbPicker.background"         : color("overlay-bgColor"),

    // Editor

    "editor.foreground"    : color("codeMirror-fgColor"),
    "editor.background"    : color("codeMirror-bgColor"),
    "editor.foldBackground": alpha(color("bgColor-neutral-muted"), 0.12), // folded lines
    "editor.border"        : color("borderColor-muted"),

    "editorLineNumber.foreground"      : color("codeMirror-lineNumber-fgColor"),
    "editorLineNumber.activeForeground": color("fgColor-default"),

    "editorCursor.foreground"    : accentForeground,
    "editorWhitespace.foreground": alpha(color("fgColor-default"), 0.4),

    "editorIndentGuide.background"      : alpha(color("fgColor-default"), 0.12),
    "editorIndentGuide.activeBackground": alpha(color("fgColor-default"), 0.24),

    "editor.lineHighlightBackground": color("bgColor-muted"), // codeMirror-activeline-bgColor feels too strong
    "editor.lineHighlightBorder"    : onlyDarkHighContrast(accentForeground),

    "editor.selectionForeground"         : onlyHighContrast(color("fgColor-onEmphasis")),
    "editor.selectionBackground"         : onlyHighContrast(color("bgColor-emphasis")) ?? color("codeMirror-selection-bgColor"),
    "editor.inactiveSelectionBackground" : onlyHighContrast(color("bgColor-neutral-emphasis")) ?? alpha(color("codeMirror-selection-bgColor"), 0.15),
    "editor.selectionHighlightBackground": alpha(scale.green[3], 0.1), // same content as the selection

    "editor.wordHighlightBackground"      : alpha(scale.green[3], 0.1),
    "editor.wordHighlightStrongBackground": alpha(scale.green[3], 0.1),
    "editor.wordHighlightBorder"          : alpha(scale.green[3], 0.1),
    "editor.wordHighlightStrongBorder"    : alpha(scale.green[3], 0.1),

    "editor.findMatchForeground"          : color("fgColor-onEmphasis"),
    "editor.findMatchBackground"          : color("bgColor-attention-emphasis"), // current search match
    "editor.findMatchHighlightBackground" : lightDark(alpha(scale.yellow[1], 0.3), alpha(scale.yellow[1], 0.2)), // other search matches

    "editor.linkedEditingBackground": alpha(accentForeground, 0.07),

    "editorBracketMatch.background": alpha(scale.green[3], 0.1),
    "editorBracketMatch.border"    : alpha(scale.green[3], 0.8),

    "editorBracketHighlight.foreground1"                 : lightDark(scale.blue[5], scale.blue[2]),
    "editorBracketHighlight.foreground2"                 : lightDark(scale.green[5], scale.green[2]),
    "editorBracketHighlight.foreground3"                 : lightDark(scale.yellow[5], scale.yellow[2]),
    "editorBracketHighlight.foreground4"                 : lightDark(scale.red[5], scale.red[2]),
    "editorBracketHighlight.foreground5"                 : lightDark(scale.pink[5], scale.pink[2]),
    "editorBracketHighlight.foreground6"                 : lightDark(scale.purple[5], scale.purple[2]),
    "editorBracketHighlight.unexpectedBracket.foreground": color("fgColor-muted"),

    "editorInlayHint.foreground"     : color("fgColor-muted"),
    "editorInlayHint.typeForeground" : color("fgColor-muted"),
    "editorInlayHint.paramForeground": color("fgColor-muted"),
    "editorInlayHint.background"     : alpha(scale.gray[3], 0.2),
    "editorInlayHint.typeBackground" : alpha(scale.gray[3], 0.2),
    "editorInlayHint.paramBackground": alpha(scale.gray[3], 0.2),

    "editor.stackFrameHighlightBackground"       : color("borderColor-attention-muted"),
    "editor.focusedStackFrameHighlightBackground": color("borderColor-success-muted"),

    "editorGutter.addedBackground"   : color("borderColor-success-muted"),
    "editorGutter.modifiedBackground": color("borderColor-attention-muted"),
    "editorGutter.deletedBackground" : color("borderColor-danger-muted"),

    "editorOverviewRuler.border": lightDark(scale.white, scale.black),

    "editorWidget.background": color("overlay-bgColor"),

    "peekViewEditor.background"              : onlyDark(color("control-transparent-bgColor-hover")),
    "peekViewEditor.matchHighlightBackground": onlyDark(color("borderColor-attention-muted")),
    "peekViewResult.background"              : onlyDark(scale.gray[9]),
    "peekViewResult.matchHighlightBackground": onlyDark(color("borderColor-attention-muted")),

    "diffEditor.insertedLineBackground": lightDark(alpha(scale.green[1], 0.3), alpha(scale.green[5], 0.15)),
    "diffEditor.insertedTextBackground": lightDark(alpha(scale.green[2], 0.5), alpha(scale.green[3], 0.3)),
    "diffEditor.removedLineBackground" : lightDark(alpha(scale.red[1], 0.3), alpha(scale.red[5], 0.15)),
    "diffEditor.removedTextBackground" : lightDark(alpha(scale.red[3], 0.4), alpha(scale.red[3], 0.3)),

    // Source control

    "gitDecoration.addedResourceForeground"      : color("fgColor-success"),
    "gitDecoration.modifiedResourceForeground"   : color("fgColor-attention"),
    "gitDecoration.deletedResourceForeground"    : color("fgColor-danger"),
    "gitDecoration.untrackedResourceForeground"  : color("fgColor-success"),
    "gitDecoration.ignoredResourceForeground"    : color("fgColor-disabled"),
    "gitDecoration.conflictingResourceForeground": color("fgColor-severe"),
    "gitDecoration.submoduleResourceForeground"  : color("fgColor-muted"),

    // Lists & overlays

    "list.highlightForeground"        : accentForeground,
    "list.hoverForeground"            : color("fgColor-default"),
    "list.activeSelectionForeground"  : color("fgColor-default"),
    "list.inactiveSelectionForeground": color("fgColor-default"),
    "list.focusForeground"            : color("fgColor-default"),
    "list.hoverBackground"            : color("control-transparent-bgColor-hover"),
    "list.activeSelectionBackground"  : color("control-transparent-bgColor-active"),
    "list.inactiveSelectionBackground": color("control-transparent-bgColor-active"),
    "list.focusBackground"            : color("bgColor-accent-muted"),
    "list.inactiveFocusBackground"    : color("bgColor-accent-muted"),

    "tree.indentGuidesStroke": color("borderColor-muted"),

    "quickInput.foreground": color("fgColor-default"),
    "quickInput.background": color("overlay-bgColor"),

    "pickerGroup.foreground": color("fgColor-muted"),
    "pickerGroup.border"    : color("borderColor-default"),

    "notifications.foreground": color("fgColor-default"),
    "notifications.background": color("overlay-bgColor"),
    "notifications.border"    : color("borderColor-default"),

    "notificationCenterHeader.foreground": color("fgColor-muted"),
    "notificationCenterHeader.background": color("bgColor-muted"),

    "notificationsInfoIcon.foreground"   : accentForeground,
    "notificationsWarningIcon.foreground": color("fgColor-attention"),
    "notificationsErrorIcon.foreground"  : color("fgColor-danger"),

    // Controls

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

    "keybindingLabel.foreground": color("fgColor-default"),

    "progressBar.background": color("bgColor-accent-emphasis"),

    "scrollbar.shadow"                : alpha(scale.gray[5], 0.2),
    "scrollbarSlider.background"      : lightDark(alpha(scale.gray[4], 0.2), alpha(scale.gray[3], 0.2)),
    "scrollbarSlider.hoverBackground" : lightDark(alpha(scale.gray[4], 0.24), alpha(scale.gray[3], 0.24)),
    "scrollbarSlider.activeBackground": lightDark(alpha(scale.gray[4], 0.28), alpha(scale.gray[3], 0.28)),

    "minimapSlider.background"      : lightDark(alpha(scale.gray[4], 0.2), alpha(scale.gray[3], 0.2)),
    "minimapSlider.hoverBackground" : lightDark(alpha(scale.gray[4], 0.24), alpha(scale.gray[3], 0.24)),
    "minimapSlider.activeBackground": lightDark(alpha(scale.gray[4], 0.28), alpha(scale.gray[3], 0.28)),

    // Text

    "textLink.foreground"      : accentForeground,
    "textLink.activeForeground": accentForeground,

    "textPreformat.foreground": color("fgColor-muted"),
    "textPreformat.background": color("control-transparent-bgColor-active"),

    "textCodeBlock.background": color("control-transparent-bgColor-active"),

    "textBlockQuote.background": color("bgColor-inset"),
    "textBlockQuote.border"    : color("borderColor-default"),

    "textSeparator.foreground": color("borderColor-muted"),

    // Debug

    "debugToolBar.background"       : color("overlay-bgColor"),
    "debugIcon.breakpointForeground": color("fgColor-danger"),

    "debugConsole.infoForeground"     : lightDark(scale.gray[6], scale.gray[3]),
    "debugConsole.warningForeground"  : lightDark(scale.yellow[6], scale.yellow[3]),
    "debugConsole.errorForeground"    : lightDark(scale.red[5], scale.red[2]),
    "debugConsole.sourceForeground"   : lightDark(scale.yellow[5], scale.yellow[2]),
    "debugConsoleInputIcon.foreground": lightDark(scale.purple[6], scale.purple[3]),

    "debugTokenExpression.name"   : lightDark(scale.blue[6], scale.blue[2]),
    "debugTokenExpression.value"  : lightDark(scale.blue[8], scale.blue[1]),
    "debugTokenExpression.string" : lightDark(scale.blue[8], scale.blue[1]),
    "debugTokenExpression.boolean": lightDark(scale.green[6], scale.green[2]),
    "debugTokenExpression.number" : lightDark(scale.green[6], scale.green[2]),
    "debugTokenExpression.error"  : lightDark(scale.red[6], scale.red[2]),

    // Symbol icons (alphabetical)

    "symbolIcon.arrayForeground"           : lightDark(scale.orange[6], scale.orange[3]),
    "symbolIcon.booleanForeground"         : lightDark(scale.blue[6], scale.blue[3]),
    "symbolIcon.classForeground"           : lightDark(scale.orange[6], scale.orange[3]),
    "symbolIcon.colorForeground"           : lightDark(scale.blue[8], scale.blue[2]),
    "symbolIcon.constantForeground"        : lightDark(scale.green[6], scale.green[2]),
    "symbolIcon.constructorForeground"     : lightDark(scale.purple[8], scale.purple[2]),
    "symbolIcon.enumeratorForeground"      : lightDark(scale.orange[6], scale.orange[3]),
    "symbolIcon.enumeratorMemberForeground": lightDark(scale.blue[6], scale.blue[3]),
    "symbolIcon.eventForeground"           : lightDark(scale.gray[6], scale.gray[4]),
    "symbolIcon.fieldForeground"           : lightDark(scale.orange[6], scale.orange[3]),
    "symbolIcon.fileForeground"            : lightDark(scale.yellow[6], scale.yellow[3]),
    "symbolIcon.folderForeground"          : lightDark(scale.yellow[6], scale.yellow[3]),
    "symbolIcon.functionForeground"        : lightDark(scale.purple[6], scale.purple[3]),
    "symbolIcon.interfaceForeground"       : lightDark(scale.orange[6], scale.orange[3]),
    "symbolIcon.keyForeground"             : lightDark(scale.blue[6], scale.blue[3]),
    "symbolIcon.keywordForeground"         : lightDark(scale.red[6], scale.red[3]),
    "symbolIcon.methodForeground"          : lightDark(scale.purple[6], scale.purple[3]),
    "symbolIcon.moduleForeground"          : lightDark(scale.red[6], scale.red[3]),
    "symbolIcon.namespaceForeground"       : lightDark(scale.red[6], scale.red[3]),
    "symbolIcon.nullForeground"            : lightDark(scale.blue[6], scale.blue[3]),
    "symbolIcon.numberForeground"          : lightDark(scale.green[6], scale.green[3]),
    "symbolIcon.objectForeground"          : lightDark(scale.orange[6], scale.orange[3]),
    "symbolIcon.operatorForeground"        : lightDark(scale.blue[8], scale.blue[2]),
    "symbolIcon.packageForeground"         : lightDark(scale.orange[6], scale.orange[3]),
    "symbolIcon.propertyForeground"        : lightDark(scale.orange[6], scale.orange[3]),
    "symbolIcon.referenceForeground"       : lightDark(scale.blue[6], scale.blue[3]),
    "symbolIcon.snippetForeground"         : lightDark(scale.blue[6], scale.blue[3]),
    "symbolIcon.stringForeground"          : lightDark(scale.blue[8], scale.blue[2]),
    "symbolIcon.structForeground"          : lightDark(scale.orange[6], scale.orange[3]),
    "symbolIcon.textForeground"            : lightDark(scale.blue[8], scale.blue[2]),
    "symbolIcon.typeParameterForeground"   : lightDark(scale.blue[8], scale.blue[2]),
    "symbolIcon.unitForeground"            : lightDark(scale.blue[6], scale.blue[3]),
    "symbolIcon.variableForeground"        : lightDark(scale.orange[6], scale.orange[3]),

    // Terminal (ANSI order: black, red, green, yellow, blue, magenta, cyan, white)

    "terminal.foreground": color("fgColor-default"),

    "terminal.ansiBlack"  : themes({ dark: scale.gray[4], dark_dimmed: scale.gray[4], dark_high_contrast: scale.gray[3] }) ?? color("ansi-black"),
    "terminal.ansiRed"    : color("ansi-red"),
    "terminal.ansiGreen"  : color("ansi-green"),
    "terminal.ansiYellow" : color("ansi-yellow"),
    "terminal.ansiBlue"   : color("ansi-blue"),
    "terminal.ansiMagenta": color("ansi-magenta"),
    "terminal.ansiCyan"   : color("ansi-cyan"),
    "terminal.ansiWhite"  : themes({ dark: scale.gray[1], dark_dimmed: scale.gray[2], dark_high_contrast: scale.gray[1] }) ?? color("ansi-white"),

    "terminal.ansiBrightBlack"  : themes({ dark: scale.gray[3], dark_dimmed: scale.gray[3], dark_high_contrast: scale.gray[2] }) ?? color("ansi-blackBright"),
    "terminal.ansiBrightRed"    : color("ansi-redBright"),
    "terminal.ansiBrightGreen"  : color("ansi-greenBright"),
    "terminal.ansiBrightYellow" : color("ansi-yellowBright"),
    "terminal.ansiBrightBlue"   : color("ansi-blueBright"),
    "terminal.ansiBrightMagenta": color("ansi-magentaBright"),
    "terminal.ansiBrightCyan"   : color("ansi-cyanBright"),
    "terminal.ansiBrightWhite"  : themes({ dark: scale.gray[0], dark_dimmed: scale.gray[1], dark_high_contrast: scale.gray[0] }) ?? color("ansi-whiteBright"),

    // Pages

    "settings.headerForeground"     : color("fgColor-default"),
    "settings.modifiedItemIndicator": color("borderColor-attention-muted"),

    "welcomePage.buttonBackground"     : color("button-default-bgColor-rest"),
    "welcomePage.buttonHoverBackground": color("button-default-bgColor-hover"),
  };
}

module.exports = getUIColors;

// Modern UI colors
// https://code.visualstudio.com/api/references/theme-color#modern-ui-colors

// These are not striclty needed and have a fallback to the default UI colors.
// https://github.com/microsoft/vscode/blob/main/src/vs/workbench/contrib/modernUI/README.md
// But can currently be used to customize the modern UI look.

function getModernUIColors({ color }) {
  return {
    "modernUI.shellBackground"        : color("bgColor-inset"),
    "modernUI.inactiveShellBackground": color("bgColor-inset"),

    "surface.background": color("bgColor-default"),
    "surface.foreground": color("fgColor-default"),
    "surface.border"    : color("borderColor-default"),

    "editor.border"                   : color("borderColor-default"),
    "modernPanel.border"              : color("borderColor-default"),
    "panelTitle.connectedTabsBorder"  : color("borderColor-default"),
    "sideBarTitle.connectedTabsBorder": color("borderColor-default"),
    "modernSash.gripForeground"       : color("fgColor-muted"),

    "modernTab.activeBackground": color("control-transparent-bgColor-active"),
    "modernTab.activeForeground": color("fgColor-default"),
    "modernTab.hoverBackground" : color("control-transparent-bgColor-hover"),
    "modernTab.hoverForeground" : color("fgColor-default"),

    "editorGroupHeader.connectedTabsBackground": color("bgColor-inset"),
    "modernEditorTab.activeBackground"         : color("bgColor-default"),
    "modernEditorTab.activeForeground"         : color("fgColor-default"),
    "modernEditorTab.inactiveBackground"       : color("bgColor-inset"),
    "modernEditorTab.hoverBackground"          : color("control-bgColor-hover"),
    "modernEditorTab.hoverForeground"          : color("fgColor-default"),
    "modernEditorTab.activeHoverBackground"    : color("control-bgColor-hover"),

    // Action backgrounds must be opaque to hide the label beneath unreserved actions.
    "modernEditorTab.activeActionBackground"     : color("bgColor-default"),
    "modernEditorTab.hoverActionBackground"      : color("control-bgColor-hover"),
    "modernEditorTab.activeHoverActionBackground": color("control-bgColor-hover"),
    "modernEditorTab.selectedActionBackground"   : color("control-bgColor-selected"),

    "modernActivityBar.background"        : color("bgColor-inset"),
    "modernActivityBar.inactiveBackground": color("bgColor-inset"),
    "modernActivityBar.border"            : color("borderColor-default"),

    "modernActivityBarItem.activeBackground": color("control-transparent-bgColor-active"),
    "modernActivityBarItem.activeForeground": color("fgColor-default"),
    "modernActivityBarItem.hoverBackground" : color("control-transparent-bgColor-hover"),
    "modernActivityBarItem.hoverForeground" : color("fgColor-default"),

    "modernSideBar.background": color("bgColor-inset"),
    "modernSideBar.foreground": color("fgColor-default"),
    "modernSideBar.border"    : color("borderColor-default"),

    "statusBar.inactiveBackground": color("bgColor-default"),
  };
}

module.exports = getModernUIColors;

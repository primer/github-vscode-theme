# GitHub's VS Code themes

![GitHub VS Code theme](https://user-images.githubusercontent.com/378023/132220037-3cd3e777-55a6-445f-9a2e-da6020ebd78d.png)

## Install

1. Go to [VS Marketplace](https://marketplace.visualstudio.com/items?itemName=GitHub.github-vscode-theme).
2. Click on the "Install" button.
3. Then [select a theme](https://code.visualstudio.com/docs/getstarted/themes#_selecting-the-color-theme). The GitHub themes try to match the themes available in [github.com's settings](https://github.com/settings/appearance):
    - [GitHub Light Default](https://vscode.dev/editor/theme/github.github-vscode-theme/GitHub%20Light%20Default)
    - [GitHub Light High Contrast](https://vscode.dev/editor/theme/github.github-vscode-theme/GitHub%20Light%20High%20Contrast)
    - [GitHub Light Colorblind](https://vscode.dev/editor/theme/github.github-vscode-theme/GitHub%20Light%20Colorblind%20(Beta))
    - [GitHub Dark Default](https://vscode.dev/editor/theme/github.github-vscode-theme/GitHub%20Dark%20Default)
    - [GitHub Dark High Contrast](https://vscode.dev/editor/theme/github.github-vscode-theme/GitHub%20Dark%20High%20Contrast)
    - [GitHub Dark Colorblind](https://vscode.dev/editor/theme/github.github-vscode-theme/GitHub%20Dark%20Colorblind%20(Beta))
    - [GitHub Dark Dimmed](https://vscode.dev/editor/theme/github.github-vscode-theme/GitHub%20Dark%20Dimmed)

Additionally, there are also two older themes. **Note**: They are not being updated anymore and are kept only for legacy reasons:

- [GitHub Light](https://vscode.dev/editor/theme/github.github-vscode-theme/GitHub%20Light) (legacy)
- [GitHub Dark](https://vscode.dev/editor/theme/github.github-vscode-theme/GitHub%20Dark) (legacy)

## Override this theme

To override this (or any other) theme in your personal config file, please follow the guide in the [color theme](https://code.visualstudio.com/api/extension-guides/color-theme) documentation. This is handy for small tweaks to the theme without having to fork and maintain your own theme.

## Contribute

1. Clone and open this [repo](https://github.com/primer/github-vscode-theme) in VS Code
2. Run `npm install` to install the dependencies.
3. Press `F5` to open a new window with your extension loaded
4. Open `Code > Preferences > Color Theme` [`⌘k ⌘t`] and pick the "GitHub ..." theme you want to test. Note: It seems this has to be done 2x because the first time it switches back to the default light theme. This might be a bug?
5. Make changes to the [`/src/theme-ui.js`](https://github.com/primer/github-vscode-theme/blob/main/src/theme-ui.js) (workbench UI colors) or [`/src/theme-syntax.js`](https://github.com/primer/github-vscode-theme/blob/main/src/theme-syntax.js) (syntax highlighting) file.
   - **UI**: For all changes to the "outer UI", like (status bar, file navigation etc.), take a look at the [Theme Color](https://code.visualstudio.com/api/references/theme-color) reference.
   - **Modern UI**: Edit [`/src/theme-ui-modern.js`](./src/theme-ui-modern.js) for the [Modern UI colors](https://code.visualstudio.com/api/references/theme-color#modern-ui-colors). These map shell, surface, tab, and activity bar colors to Primer semantic tokens. Preview them in a supporting VS Code build with `workbench.experimental.modernUI` enabled; see the [Modern UI README](https://github.com/microsoft/vscode/blob/main/src/vs/workbench/contrib/modernUI/README.md) for tab styles and fallback behavior.
   - **Syntax**: For changes to the "code highlighting", examine the syntax scopes by invoking the [`Developer: Inspect Editor Tokens and Scopes`](https://code.visualstudio.com/api/language-extensions/syntax-highlight-guide#scope-inspector) command from the Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P` on Mac) in the Extension Development Host window.
6. Run `npm run build` to update the theme and `npm test` to check the generated colors and key contrast combinations. You can also run `npm start` instead to automatically rebuild the theme while making changes and no reloading should be necessary.
7. Once you're happy, commit your changes and open a PR.

Note:

- If possible use colors from [Primer's color system](https://primer.style/primitives/colors).
- The themes use [Primer Primitives](https://github.com/primer/primitives)' semantic tokens and color scales; the classic `GitHub Light` and `GitHub Dark` themes are no longer maintained and are committed as static files in [`/themes`](./themes).

## Publish (internal)

> Note: Publishing a new version of this theme is only meant for maintainers.

This repo uses [changesets](https://github.com/atlassian/changesets) to automatically make updates to [CHANGELOG.md](https://github.com/primer/github-vscode-theme/blob/main/CHANGELOG.md) and publish a new version to the [VS Marketplace](https://marketplace.visualstudio.com/items?itemName=GitHub.github-vscode-theme).

const chroma = require("chroma-js");
const { getColors } = require("./colors");
const getUIColors = require("./theme-ui");
const getModernUIColors = require("./theme-ui-modern");
const getSyntaxColors = require("./theme-syntax");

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

  const helpers = { color, scale, themes, onlyDark, onlyHighContrast, onlyDarkHighContrast, lightDark, alpha, accentForeground };

  return {
    name: name,
    colors: {
      ...getUIColors(helpers),
      ...getModernUIColors(helpers),
    },
    semanticHighlighting: true,
    tokenColors: getSyntaxColors(helpers),
  };
}

module.exports = getTheme;

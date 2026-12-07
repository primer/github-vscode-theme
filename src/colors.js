const path = "@primer/primitives/dist/json/colors/";

function getColors(theme) {
  switch (theme) {
    case "light": {
      const lightColors = require(`${path}light.json`);

      // Temp override until Primitives are updated
      lightColors.success.emphasis = "#1f883d";
      lightColors.btn.primary.bg = lightColors.success.emphasis;
      lightColors.btn.primary.hoverBg = lightColors.scale.green[5];
      lightColors.fg.default = "#1f2328";
      lightColors.fg.muted = "#656d76";

      return lightColors;
    }
    case "light_high_contrast":
      return require(`${path}light_high_contrast.json`);
    case "light_colorblind":
      return require(`${path}light_colorblind.json`);
    case "dark": {
      const darkColors = require(`${path}dark.json`);

      // Temp override until Primitives are updated
      darkColors.fg.default = "#e6edf3";
      darkColors.fg.muted = "#7d8590";
      darkColors.accent.fg = "#2f81f7";
      darkColors.severe.subtle = "rgba(219, 109, 40, 0.1)";
      darkColors.danger.subtle = "rgba(248, 81, 73, 0.1)";
      darkColors.done.subtle = "rgba(163, 113, 247, 0.1)";
      darkColors.sponsors.subtle = "rgba(219, 97, 162, 0.1)";

      return darkColors;
    }
    case "dark_high_contrast":
      return require(`${path}dark_high_contrast.json`);
    case "dark_colorblind":
      return require(`${path}dark_colorblind.json`);
    case "dark_dimmed": {
      const dimmedColors = require(`${path}dark_dimmed.json`);

      // Temp override until Primitives are updated
      dimmedColors.fg.default = "#d1d7e0";

      return dimmedColors;
    }
    default:
      throw new Error(`Colors are missing for value: ${theme}`);
  }
}

module.exports = {
  getColors,
};

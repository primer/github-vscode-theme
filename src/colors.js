const chroma = require("chroma-js");

// The high-contrast scale filenames are spelled "constrast" in Primitives.
const scaleThemes = {
  light: "light",
  light_high_contrast: "light-high-constrast",
  light_colorblind: "light",
  dark: "dark",
  dark_high_contrast: "dark-high-constrast",
  dark_colorblind: "dark",
  dark_dimmed: "dark-dimmed",
};

function getColors(theme) {
  if (!Object.hasOwn(scaleThemes, theme)) {
    throw new Error(`Colors are missing for value: ${theme}`);
  }

  const tokenTheme = theme.replace(/_/g, "-");
  const tokens = require(`@primer/primitives/dist/docs/functional/themes/${tokenTheme}.json`);
  const palette = new Map(
    require(`@primer/primitives/dist/figma/scales/${scaleThemes[theme]}.json`)
      .map((token) => [token.name, token])
  );

  const color = (name) => {
    const token = tokens[name];
    if (!token || token.type !== "color" || !chroma.valid(token.value)) {
      throw new Error(`Invalid or missing color token "${name}" for theme "${theme}"`);
    }
    return chroma(token.value).hex();
  };

  const paletteColor = (name) => {
    const token = palette.get(`base/color/${name}`);
    const value = token && token.value;
    if (
      !token ||
      token.type !== "COLOR" ||
      !value ||
      ![value.r, value.g, value.b, value.a].every(
        (component) => Number.isFinite(component) && component >= 0 && component <= 1
      )
    ) {
      throw new Error(`Invalid or missing palette color "${name}" for theme "${theme}"`);
    }
    return chroma(value.r * 255, value.g * 255, value.b * 255, value.a).hex();
  };

  const scale = Object.fromEntries(
    ["blue", "green", "yellow", "orange", "red", "purple", "pink"].map((name) => [
      name,
      Array.from({ length: 10 }, (_, index) => paletteColor(`${name}/${index}`)),
    ])
  );
  scale.black = paletteColor("black");
  scale.white = paletteColor("white");

  // The new neutral scale has 14 steps and runs in opposite directions in light and dark modes.
  const grayIndices = theme.startsWith("light")
    ? [1, 3, 6, 7, 8, 9, 9, 10, 11, 12]
    : [12, 11, 10, 9, 8, 7, 6, 3, 2, 1];
  scale.gray = grayIndices.map((index) => paletteColor(`neutral/${index}`));

  if (theme.endsWith("colorblind")) {
    scale.green = scale.blue;
    scale.red = scale.orange;
  }

  return { color, scale };
}

module.exports = {
  getColors,
};

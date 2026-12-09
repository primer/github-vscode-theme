const fs = require("fs").promises;
const path = require("path");
const getTheme = require("./theme");
const getClassicTheme = require("./classic/theme");

const themes = [
  { file: "light-default", theme: "light", name: "GitHub Light Default" },
  { file: "light-high-contrast", theme: "light_high_contrast", name: "GitHub Light High Contrast" },
  { file: "light-colorblind", theme: "light_colorblind", name: "GitHub Light Colorblind" },
  { file: "dark-default", theme: "dark", name: "GitHub Dark Default" },
  { file: "dark-high-contrast", theme: "dark_high_contrast", name: "GitHub Dark High Contrast" },
  { file: "dark-colorblind", theme: "dark_colorblind", name: "GitHub Dark Colorblind" },
  { file: "dark-dimmed", theme: "dark_dimmed", name: "GitHub Dark Dimmed" },
  { file: "light", classic: "light", name: "GitHub Light" },
  { file: "dark", classic: "dark", name: "GitHub Dark" },
];

const outputDir = path.join(__dirname, "..", "themes");

function buildTheme({ theme, classic, name }) {
  return classic ? getClassicTheme({ style: classic, name }) : getTheme({ theme, name });
}

async function build() {
  await fs.mkdir(outputDir, { recursive: true });
  await Promise.all(
    themes.map((entry) =>
      fs.writeFile(path.join(outputDir, `${entry.file}.json`), JSON.stringify(buildTheme(entry), null, 2))
    )
  );
}

if (require.main === module) {
  build().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}

module.exports = { themes };

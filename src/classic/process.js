const chroma = require("chroma-js");

/*
 * Generate color variant by inverting
 * luminance in the  HSL representation
 */
function getVariant(hex, style) {
  if (style === "dark") {
    const c = chroma(hex);
    return c.set("hsl.l", 1 - c.get("hsl.l")).hex();
  } else {
    return hex;
  }
}

module.exports = {
  getVariant,
};

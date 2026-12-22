// Line comment
/* Block comment */
/**
 * JSDoc comment
 * @param {string} name - The name
 * @returns {Promise<number>}
 */
import fs from "node:fs";
import { readFile as read, writeFile } from "node:fs/promises";
export * from "./other.js";

const MAX_COUNT = 42;
let counter = 0x1f + 0b1010 + 0o17 + 1_000_000 + 3.14e-2 + 10n;
var legacy = null ?? undefined;
const flags = [true, false, NaN, Infinity];

const pattern = /^(?<year>\d{4})-(\d{2})\s*[a-z]+$/giu;
const escaped = "Tab\tnew line\n quote \" unicode \u00e9";
const single = 'single quoted';
const template = `Hello ${name.toUpperCase()}, you have ${counter + 1} items`;

function greet(name, { greeting = "Hi", punctuation = "!" } = {}, ...rest) {
  if (!name) {
    throw new TypeError(`Invalid name: ${name}`);
  }
  return `${greeting}, ${name}${punctuation}`;
}

const add = (a, b) => a + b;

async function* generate(limit) {
  for (let i = 0; i < limit; i++) {
    yield await Promise.resolve(i);
  }
}

class Animal extends EventTarget {
  static count = 0;
  #secret = "private";

  constructor(name) {
    super();
    this.name = name;
    Animal.count++;
  }

  get description() {
    return `${this.name} (${this.#secret})`;
  }

  speak() {
    console.log(`${this.name} makes a sound.`);
  }
}

label: for (const [key, value] of Object.entries({ a: 1, b: 2 })) {
  switch (typeof value) {
    case "number":
      continue label;
    default:
      break label;
  }
}

try {
  const data = JSON.parse(fs.readFileSync("data.json", "utf8"));
  data?.items?.forEach((item) => delete item.id);
} catch (error) {
  console.error(error instanceof SyntaxError ? "Bad JSON" : error.message);
} finally {
  counter = void 0;
}

export default Animal;

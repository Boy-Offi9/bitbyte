import { parseArgs } from "../modules/module.js";

export const { values, positionals } = parseArgs({
  args: process.argv.slice(2),

  options: {
    version: {
      short: "v",
      type: "boolean",
    },
    help: {
      short: "h",
      type: "boolean",
    },
    install: {
      short: "i",
      type: "string",
    },
    list: {
      short: "l",
      type: "boolean",
    },
    devs: {
      short: "d",
      "type":"boolean"
    },
    silent: {
      short: "s",
      type: "boolean"
    },
    dir: {
      type: "string"
    }
  },
  allowPositionals: true,
});

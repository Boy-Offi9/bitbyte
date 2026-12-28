import { 
  parseArgs,
  help
} from "../modules/module.js";
//declare tmp values;

var values,positionals;

try{ 
  
  ({ values, positionals } = parseArgs({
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
    },

    setup: {
      type: "string",
    },
    session:{
      type: "string",
      short:"ss"
    },
    phone:{
      type:"string"
    },
    prefix: {
      type: "string"
    }
  },
  allowPositionals: true,
}))

} catch (err) {
  console.error(e);
   help();
  };

export {
  values,
  positionals
};

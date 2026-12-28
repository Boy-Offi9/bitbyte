//use strict;
import {
  fs,
  os,
  parseArgs,
  sleep,
  configFetchJs,
  configFetchJson,
  help,
  verifyGit,
  process,
  spawnSync,
  returnErr
} from "../modules/module.js";

import path, { dirname } from "node:path";
import { fileURLToPath } from "node:url";
var __dirname = dirname(fileURLToPath(import.meta.url));

var verified_response = await verifyGit();

if (!verified_response.ok) {
  console.error(
    verified_response.reason ||
      "unknown error, reinstall required or wait for a stable version"
  );
  process.exit(1);
}

const args = process.argv;
//argvs;

const { values, positionals } = parseArgs({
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

var home_dir_path =  path.join(os.homedir(), ".bytebin");
    /*/bytebin registry: verifyGit stamps it in the home directory, so the
    CLI reads the same file instead of a cwd copy that never gets updated*/
var system_dir_path = path.join(__dirname, "../bots", "auto_bots.json");

//nothing
if (args.length < 3) {
  //console.log(fs.existsSync(license_path));

  var readLicense = `MIT License

Copyright (c) 2026 cyber cyphers

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

  console.log(`bytebin 2026, a standalone computer binary that provides developers, whatsapp bot users and terminal lovers with a simple way to deploy various services, such as whatsapp bots, developers apis, Ai models and many other services;\n ${readLicense}
  `);
  readLicense = null;
}

if (values?.version && positionals.length > 0) {
  help();
} else {
  if (values?.version && positionals.length === 0) {
    console.log(configFetchJson("version"));
    process.exit(0);
  }
}

if (values?.help) {
  console.log(`usage: bytebin [options]

  -v, --version              print the current version
  -l, --list                 list available bots
  -i, --install <name>       clone the named bot into ./<name>
  -h, --help                 show this message
  -d --devs.                 List all contributors
  `);
  process.exit(0);
}
//install | clone  route
  
else if (values.install) {
  var installName =
    (typeof values.install === "string" && values.install) || positionals[0];

  if (!installName) {
    console.error(
      "--install or -i needs a bot name, run `bytebin --list` to see the available ones"
    );
    process.exit(1);
  }
   
  
  var readRegistry = fs.existsSync(home_dir_path) ?
    fs.readFileSync(home_dir_path, "utf8") :
    fs.readFileSync(system_dir_path, "utf8");
  var bots;
  try {
    bots = JSON.parse(readRegistry);
  } catch {
    console.error("the bytebin registry file has been tampered with, re-installation is required");
    process.exit(1);
  }

  var bot = bots.find((entry) => entry.name?.toLowerCase()?.trim() === installName?.trim()?.toLowerCase());

  if (!bot) {
    console.error(
      `unknown bot: ${installName}, run \`bytebin --list\` to see the available ones`
    );
    process.exit(1);
  };

  var target = values.dir ? String(path.join(os.homedir(),`${values.dir}`,installName )) : path.join(process.cwd(), String(bot.name)?.trim()?.toLowerCase());

  /*/one copy of a bot at a time: refuse before cloning if the same repo
  already sits at the target, in the home directory or in the working
  directory, so an install with an absolute path never duplicates an
  existing install and the other way around*/
  var alreadyAt = [target, path.join(os.homedir(), installName), path.join(process.cwd(), installName.toLowerCase())].find(fs.existsSync);
  if(alreadyAt){
    console.error(`${installName} already exists at ${alreadyAt}, remove it first or pick another name with --dir`);
    process.exit(1);
  }

  var pre_path_popped = target.split(path.sep);
  pre_path_popped?.pop();
  pre_path_popped = pre_path_popped.join(path.sep);

  if(!fs.existsSync(String(pre_path_popped))){
     if(!values.silent){
       console.log(`${pre_path_popped} does not exists in your directory tree, creating directory...`);
     }
fs.mkdirSync(String(pre_path_popped),{
  recursive:true,
  force:true
                                     });
    if(!values.silent){
      console.log(`${pre_path_popped} creation success`);
    }
  }

  
  if(fs.existsSync(target)){
    if(!values.silent){
     console.log(`${installName} already exists in ${target} directory`);
    };
    process.exit(1);
  };
  
  if(!values.silent){
       console.log(`installing ${installName?.trim()?.toLowerCase()} into ${target} directory....`);
    }
  var clone = spawnSync("git", ["clone", bot.url, target], {
    stdio: values.silent? "ignore" : "inherit",
  });
      
  if (clone.status !== 0) {
    console.error(`could not clone ${bot.url} it might have been toggled to private or revoked`);
    process.exit(1);
  }
if(!values.silent){
  console.log(`${bot.name} installation success to path ${target}`);
};
  process.exit(0);
}

  //devs fetch routes
  
  else if(values.devs && positionals.length === 0){
    var fetchedContributors = configFetchJson("contributors");
    console.log("\t\t\tCONTRIBUTORS");
    
for(var arg of fetchedContributors){
  console.log(`Dev:  ${arg?.name || "N/A"}
  Repo_url:  ${arg?.url || "N/A"}
  Telegram: ${arg?.telegram || "N/A"}`?.trim());
    };
    process.exit(0);
  }
  
//plugin list route;
else if (values.list) {
  if (values.list && positionals.length > 0) {
    help();
  } else {
    
    
    var readContent = fs.existsSync(home_dir_path) ? fs.readFileSync(
      home_dir_path,
      "utf8"
    ) : fs.readFileSync(system_dir_path,"utf8")

    try{
var listed = JSON.parse(readContent);
    }catch{
      throw new Error("The json file has beem tampered with, re-installation is required");
    };
    
    for (var bot of listed) {
      console.log(`${bot.name}
  repo:     ${bot.url}
  category: ${bot.category || "unknown"}
  syntax:   ${bot.syntax || "unknown"}
  live:     ${
    bot.isLive === null || bot.isLive === undefined ? "unknown" : bot.isLive
  }`);
    }
  }
}


process.on("uncaughtException",(uExp)=>{
  return returnErr(uExp || "unknown excpetion");
})


process.on("unhandledRejection",(uRjn)=>{
  return returnErr(uRjn || "unknown rejection" );
})

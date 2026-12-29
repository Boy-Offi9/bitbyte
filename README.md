# bytebin

a small node CLI that sets up and manages self-hosted services on your machine, starting with WhatsApp bots. it resolves bot entries from its registry (`bots/auto_bots.json`), clones them where you want them, and tracks whether each registered repo is still reachable.

## requirements

- node >= 20 (bytebin has no dependencies beyond node itself)
- git (used by `--install`)

## install

clone and run the launcher:
 # shell
```bash
git clone https://github.com/cybercyphers/bytebin.git
chmod +x bytebin/bit.sh
./bytebin/bit.sh —version
```
# NodeJs -ESM
```bash
  npm install bytebin
```
```Javascript
 import { spawnSync } from "node:child_process"
 
 spawnSync(
 /* 
 npx to find bytebin standalone binary exec any where in your directory automatically
 */
   "npx" /*|| path to standalone binary executable*/,
   ["bytebin", "--version"],
   {stdio: "inherit"}
 );


```


## usage

```bash
bytebin [options]

  -v, --version          print the current version
  -l, --list             list available bots
  -i, --install <name>   clone the named bot into ./<name>
  -h, --help             show this message
  -d, —-devs             list all contributors
      --setup             setup a selected bot or program

```

running `bytebin` with no options prints the version banner and license.

## the bot registry

`bots/auto_bots.json` is the list of bots bytebin knows about:

```json
{
  "name": "cypherMd",
  "url": "https://github.com/cybercyphers/cypher_md.git",
  "verified": true,
  "category": "WAB",
  "syntax": "terminal",
  "lastLive": null,
  "isLive": null
}
```

- `name` is what you pass to `--install` thay can be found in auto_bots.json
- `url` is the git repo to clone
- `category` is what type of bot it is `WAB` for Whatsapp-Bot `AIM` for ai model and more
- `syntax` is how the bot is used whether in terminal style prefix or normal 
- `lastLive` / `isLive` are managed by bytebin, leave them `null`

## state

bytebin keeps its copy of the registry in `~/.bytebin`. on each run it re-checks any entry whose reachability check is older than a week, stamps the result, and saves the full list back. deleting `~/.bytebin` resets it to the bundled registry.

## development

```bash
node source/index.js [options]
```

CI runs `node --check` over every source file plus a CLI smoke test (`--version`, `--list`, `--help`) on node 20 and 22.

## license

MIT

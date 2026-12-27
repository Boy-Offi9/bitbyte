#!/bin/bash
# bitbyte launcher: needs node >= 20, runs the CLI with all args passed through

if ! command -v node >/dev/null 2>&1; then
  echo "bitbyte needs node.js (>= 20) installed: https://nodejs.org" >&2
  exit 1
fi

NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]")
if [ "$NODE_MAJOR" -lt 20 ]; then
  echo "your node is too old (v$NODE_MAJOR), please upgrade to node >= 20" >&2
  exit 1
fi

SCRIPT_DIR=$(node -e "
  const fs = require('fs');
  const path = require('path');
  const rawDir = path.dirname(path.resolve(process.argv[1]));
  const realDir = path.dirname(fs.realpathSync(process.argv[1]));

  const candidates = [
    realDir,
    path.resolve(realDir, '..', 'bitbyte'),
    path.resolve(rawDir, '..', 'bitbyte')
  ];

  const match = candidates.find(d => fs.existsSync(path.join(d, 'source', 'index.js')));
  console.log(match || realDir);
" "${BASH_SOURCE[0]}")

exec node "$SCRIPT_DIR/source/index.js" "$@"

#!/bin/bash
# PROTOTYPE - NOT FOR PRODUCTION
# Step-by-step play: run from tools/. First: echo '[]' > game.json
# add.sh <file> <form> <seed> '<json actions to append, comma separated>'
f=$1; python3 - "$f" "$4" <<'PY'
import json,sys
a=json.load(open(sys.argv[1])); a+=json.loads('['+sys.argv[2]+']'); json.dump(a,open(sys.argv[1],'w'))
PY
node play.js $2 $3 $f

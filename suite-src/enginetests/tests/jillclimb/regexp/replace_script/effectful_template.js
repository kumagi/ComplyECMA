/*---
description: jillclimb regexp::replace_script::effectful_template
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let hits = 0;
const groups = {
  get name() {
    hits++;
    return hits;
  },
};
const re = new RegExp("x");
re.exec = function(s) {
  return {
    length: 3,
    0: "too long",
    1: {
      toString() {
        return undefined;
      },
    },
    index: -9,
    groups: groups,
  };
};
const out = "x".replace(re, "$1:$2:$<name>:$<name>:$'");
checkEval(hits === 2 && out === "undefined::1:2:", "true");


;__ce.end(undefined);

/*---
description: jillclimb regexp::replace_script::unicode_sets_advance
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let flagsReads = 0, first = true;
const re = {
  global: true,
  unicode: false,
  get flags() {
    flagsReads++;
    return "gv";
  },
  exec() {
    if (!first) return null;
    first = false;
    return { 0: "", index: 0 };
  },
};
const out = RegExp.prototype[Symbol.replace].call(re, "🐛", "x");
checkEval(flagsReads === 1 && re.lastIndex === 2 && out === "x🐛", "true");


;__ce.end(undefined);

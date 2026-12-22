/*---
description: jillclimb regexp::script::numeric_named_substitution
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let hits = 0;
const groups = {
  get 0() {
    ++hits;
    return "X";
  },
};
const re = {
  flags: "",
  exec() {
    return { 0: "a", groups };
  },
};
checkEval(RegExp.prototype[Symbol.replace].call(re, "a", "$<0>") === "X" && hits === 1, "true");


;__ce.end(undefined);

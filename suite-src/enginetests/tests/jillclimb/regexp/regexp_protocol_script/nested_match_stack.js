/*---
description: jillclimb regexp::regexp_protocol_script::nested_match_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const match = RegExp.prototype[Symbol.match];
function nested(level) {
  let n = 0;
  const re = {
    flags: "g",
    exec(s) {
      n++;
      if (n === 1) return { 0: level };
      if (n === 2) {
        if (level > 0 && !nested(level - 1)) throw 1;
        return { 0: s };
      }
      return null;
    },
  };
  const a = match.call(re, "!");
  return a.length === 2 && a[0] === "" + level && a[1] === "!";
}
let ok = false;
try {
  ok = nested(30);
} catch (e) {}
checkEval(ok, "true");


;__ce.end(undefined);

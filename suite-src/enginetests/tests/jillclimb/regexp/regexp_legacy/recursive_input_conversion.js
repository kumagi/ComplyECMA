/*---
description: jillclimb regexp::regexp_legacy::recursive_input_conversion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let depth = 0;
const input = {
  toString() {
    const n = ++depth;
    if (n < 48) RegExp.$_ = input;
    return n;
  },
};
try {
  RegExp.input = input;
} catch (e) {}
checkEval(RegExp.input === "1" && depth === 48, "true");


;__ce.end(undefined);

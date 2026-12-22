/*---
description: jillclimb method::script::static_abrupt
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
try {
  class C {
    static a = ++n;
    static [C] = ++n;
  }
} catch (e) {
  if (e.name === "ReferenceError") n += 10;
}
checkEval(n === 10, "true");


;__ce.end(undefined);

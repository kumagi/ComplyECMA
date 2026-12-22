/*---
description: jillclimb method::script::static_abrupt_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
try {
  class C {
    static ["prototype"] = ++n;
    static [++n] = ++n;
  }
} catch (e) {
  if (e.name === "TypeError") n += 10;
}
checkEval(n === 12, "true");


;__ce.end(undefined);

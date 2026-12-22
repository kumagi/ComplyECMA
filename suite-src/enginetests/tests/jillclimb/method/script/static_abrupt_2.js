/*---
description: jillclimb method::script::static_abrupt_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
try {
  class C {
    static [++n] = ++n;
    static {
      throw n;
    }
    static [++n] = ++n;
  }
} catch (e) {
  n += e;
}
checkEval(n === 6, "true");


;__ce.end(undefined);

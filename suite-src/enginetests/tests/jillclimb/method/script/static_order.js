/*---
description: jillclimb method::script::static_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
class C {
  static [++n] = ++n;
  static {
    n += this[1];
  }
  static [++n] = this.later();
  [++n]() {}
  static later() {
    return n;
  }
}
checkEval(n === 8 && C[1] === 4 && C[2] === 8 && C.prototype[3].name === "3", "true");


;__ce.end(undefined);

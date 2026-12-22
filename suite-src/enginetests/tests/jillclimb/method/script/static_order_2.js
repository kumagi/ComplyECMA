/*---
description: jillclimb method::script::static_order_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let k = Symbol();
class C {
  static [k] = 9;
  static value;
  static seen = this.value === undefined;
}
checkEval(C[k] === 9 && C.seen, "true");


;__ce.end(undefined);

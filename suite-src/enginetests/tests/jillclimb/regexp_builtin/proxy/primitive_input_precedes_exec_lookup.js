/*---
description: jillclimb regexp_builtin::proxy::primitive_input_precedes_exec_lookup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const test = RegExp.prototype.test;
const symbol = Symbol();
let reads = 0;
const rx = {
  get exec() {
    ++reads;
    return function(s) {
      return this === rx && s === "1" ? {} : null;
    };
  },
};
const hit = test.call(rx, 1);
let threw = false;
try {
  test.call(rx, symbol);
} catch (e) {
  threw = e instanceof TypeError;
}
checkEval(hit && threw && reads === 1, "true");


;__ce.end(undefined);

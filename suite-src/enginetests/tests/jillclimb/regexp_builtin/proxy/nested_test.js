/*---
description: jillclimb regexp_builtin::proxy::nested_test
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const test = RegExp.prototype.test;
let depth = 0;
const p = new Proxy(
  {},
  {
    get(t, k, r) {
      if (r !== p || k !== "exec") throw 1;
      if (++depth < 32 && !test.call(p, 1)) throw 2;
      return function(s) {
        return this === p && s === "1" ? {} : null;
      };
    },
  },
);
let ok = false;
try {
  ok = test.call(p, 1);
} catch (e) {}
checkEval(ok && depth === 32, "true");


;__ce.end(undefined);

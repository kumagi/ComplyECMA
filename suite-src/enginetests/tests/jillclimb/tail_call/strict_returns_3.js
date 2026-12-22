/*---
description: jillclimb tail_call::strict_returns_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
let o = {
  a(n, x) {
    return n ? this.b(x, n - 1) : x;
  },
  b(x, n) {
    return (0, this.a(n, x));
  },
};
checkEval(o.a(128, 7), "7");


;__ce.end(undefined);

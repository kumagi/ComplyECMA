/*---
description: jillclimb promise_builtin::guest::primitive_then_keeps_its_receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = 0;
Object.defineProperty(Number.prototype, "then", {
  get: function() {
    "use strict";
    if (typeof this !== "number") throw 1;
    trace = trace * 10 + this;
    return function(yes, no) {
      "use strict";
      if (this === 2 && yes === undefined && no === 7) return this;
      if (this === 3) {
        yes(4);
        return;
      }
      throw 1;
    };
  },
});
const n = Promise.prototype.catch.call(2, 7);
function C(e) {
  e(x => {
    trace = trace * 10 + x[0];
  }, e => {
    throw e;
  });
}
C.resolve = x => x;
C.all = Promise.all;
C.all([3]);
checkEval(n === 2 && trace === 234, "true");


;__ce.end(undefined);

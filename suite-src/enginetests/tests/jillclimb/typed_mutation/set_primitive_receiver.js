/*---
description: jillclimb typed_mutation::set_primitive_receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = new Uint8Array(2), seen;
Object.defineProperty(Number.prototype, "length", {
  get: function() {
    "use strict";
    seen = this;
    this[0] = 7;
    return 2;
  },
});
Object.defineProperty(Number.prototype, "1", {
  get: function() {
    "use strict";
    return seen === this ? this[0] + 1 : 0;
  },
});
checkEval(a.set(42) === undefined && seen.valueOf() === 42 && a[0] === 7 && a[1] === 8, "true");


;__ce.end(undefined);

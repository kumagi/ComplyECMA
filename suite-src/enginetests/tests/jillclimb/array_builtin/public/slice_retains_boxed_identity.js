/*---
description: jillclimb array_builtin::public::slice_retains_boxed_identity
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.defineProperty(Number.prototype, "length", {
  get() {
    "use strict";
    const box = this;
    return {
      valueOf() {
        box[0] = box;
        return 1;
      },
    };
  },
});
const a = Array.prototype.slice.call(7);
checkEval(a.length === 1 && a[0] === a[0][0] && a[0].valueOf() === 7, "true");


;__ce.end(undefined);

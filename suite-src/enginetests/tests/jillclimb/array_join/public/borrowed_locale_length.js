/*---
description: jillclimb array_join::public::borrowed_locale_length
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = new Int8Array([1, 2]);
let reads = 0;
Object.defineProperty(a, "length", {
  get() {
    ++reads;
    return 4;
  },
});
checkEval(a.toLocaleString() === "1,2" && reads === 0
  && Array.prototype.toLocaleString.call(a) === "1,2,," && reads === 1, "true");


;__ce.end(undefined);

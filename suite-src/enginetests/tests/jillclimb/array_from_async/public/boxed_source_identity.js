/*---
description: jillclimb array_from_async::public::boxed_source_identity
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let ok = false, box;
Object.defineProperty(Number.prototype, "length", {
  get() {
    box = this;
    return 1;
  },
});
Object.defineProperty(Number.prototype, "0", {
  get() {
    return this;
  },
});
Array.fromAsync(-0).then(a => {
  ok = a[0] === box && Object.is(+box, -0);
});
checkEval(!ok, "true");


;__ce.end(undefined);

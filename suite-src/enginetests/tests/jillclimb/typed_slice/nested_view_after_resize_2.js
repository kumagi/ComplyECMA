/*---
description: jillclimb typed_slice::nested_view_after_resize_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const bytes = new ArrayBuffer(6, { maxByteLength: 8 });
const a = new Int8Array(bytes), target = new Uint8Array([99]);
let requested, rejected = false;
a.constructor = {
  [Symbol.species]: function(n) {
    requested = n;
    return target;
  },
};
const start = {
  valueOf() {
    bytes.resize(2);
    return 1;
  },
};
try {
  a.slice(start, 4);
} catch (e) {
  rejected = e instanceof TypeError;
}
checkEval(rejected && requested === 3 && target[0] === 99, "true");


;__ce.end(undefined);

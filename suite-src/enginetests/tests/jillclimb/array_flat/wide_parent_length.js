/*---
description: jillclimb array_flat::wide_parent_length
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const marker = {};
const source = {
  length: 4294967297.5,
  0: [42],
  get 1() {
    throw marker;
  },
};
let seen;
try {
  Array.prototype.flat.call(source);
} catch (e) {
  seen = e;
}
checkEval(seen === marker, "true");


;__ce.end(undefined);

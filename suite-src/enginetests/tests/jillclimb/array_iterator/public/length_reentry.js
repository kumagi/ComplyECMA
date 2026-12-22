/*---
description: jillclimb array_iterator::public::length_reentry
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let inside = false;
let source = {
  0: 42,
  get length() {
    if (inside) return 0;
    inside = true;
    return it.next().done ? 1 : 0;
  },
};
let it = Array.prototype.values.call(source);
let first = it.next();
checkEval(!first.done && first.value === 42 && it.next().done, "true");


;__ce.end(undefined);

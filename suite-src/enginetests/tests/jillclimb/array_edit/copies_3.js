/*---
description: jillclimb array_edit::copies_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0,
  o = {
    length: 2,
    get 0() {
      return ++n;
    },
    get 1() {
      return ++n;
    },
  };
let a = Array.prototype.toReversed.call(o);
checkEval(a[0] === 1 && a[1] === 2 && n === 2, "true");


;__ce.end(undefined);

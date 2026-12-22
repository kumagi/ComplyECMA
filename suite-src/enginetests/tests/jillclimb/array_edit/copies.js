/*---
description: jillclimb array_edit::copies
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [1, , 3];
Object.defineProperty(a, "constructor", {
  get() {
    throw 0;
  },
});
let b = a.toReversed();
let c = a.with(-1, 5);
checkEval(b !== a && b[0] === 3 && 1 in b && b[2] === 1 && !(1 in a)
  && c[0] === 1 && 1 in c && c[1] === undefined && c[2] === 5 && a[2] === 3, "true");


;__ce.end(undefined);

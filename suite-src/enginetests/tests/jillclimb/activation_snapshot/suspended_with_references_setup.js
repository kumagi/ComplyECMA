/*---
description: jillclimb activation_snapshot::suspended_with_references_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = 11, object = { x: 7 }, make;
with (object) {
  make = function*() {
    "use strict";
    x += yield 2;
    return x;
  };
}
let a = make(), b = make();
checkEval(a.next().value === 2 && b.next().value === 2, "true");


;__ce.end(undefined);

/*---
description: jillclimb lower_pattern::pattern::catch_bindings
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = 2;
try {
  throw { x: 7 };
} catch ({ x }) {
  x++;
}
checkEval(x, "2");


;__ce.end(undefined);

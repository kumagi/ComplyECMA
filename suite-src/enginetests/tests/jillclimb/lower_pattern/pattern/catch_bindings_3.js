/*---
description: jillclimb lower_pattern::pattern::catch_bindings_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
try {
  try {
    throw null;
  } catch ({ x }) {
    n = 10;
  } finally {
    n++;
  }
} catch {
  n += 2;
}
checkEval(n, "3");


;__ce.end(undefined);

/*---
description: jillclimb object_environment::scope_depth_and_completion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = 1, n = 0;
outer: for (let i = 0; i < 4; i++)
  with ({ x: 2 }) {
    n += x;
    if (i === 1) break outer;
    continue outer;
  }
let obj = { x: 3 };
try {
  with (obj) throw x;
} catch (e) {
  n += e + x;
}
checkEval(x === 1 && n === 8, "true");


;__ce.end(undefined);

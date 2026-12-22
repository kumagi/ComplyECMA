/*---
description: jillclimb lower_iteration::iteration::lexical_iteration_captures
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a, b, x = 3, i = 0, it = {};
it[Symbol.iterator] = () => it;
it.next = () => ({ done: i === 2, value: ++i });
for (let x of it) {
  if (x === 1) a = () => x;
  else b = () => x;
  x *= 10;
}
checkEval(x + a() + b(), "33");


;__ce.end(undefined);

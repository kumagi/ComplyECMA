/*---
description: jillclimb activation_snapshot::delegation_and_private_cursors_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* g(obj) {
  for (let p in obj) {
    let n = Math.max(...[3, 5], yield p);
    yield* [n, 42n];
  }
}
let source = { a: 1, b: 2 }, a = g(source);
checkEval(a.next().value === "a", "true");


;__ce.end(undefined);

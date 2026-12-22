/*---
description: jillclimb array_flat::nested_mapping
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(n) {
  const child = [];
  Object.defineProperty(child, "0", {
    get() {
      return n === 0 ? 0 : 1 + f(n - 1);
    },
  });
  return [n].flatMap(() => child)[0];
}
checkEval(f(60) === 60, "true");


;__ce.end(undefined);

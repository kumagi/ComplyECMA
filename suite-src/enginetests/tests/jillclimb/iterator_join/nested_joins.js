/*---
description: jillclimb iterator_join::nested_joins
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function join(n) {
  if (n === 0) return "x";
  const item = {
    toString() {
      return join(n - 1);
    },
  };
  return [n, item].values().join("");
}
let ok = false;
try {
  ok = join(32).length === 56;
} catch (e) {}
checkEval(ok, "true");


;__ce.end(undefined);

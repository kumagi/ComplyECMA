/*---
description: jillclimb bytecode::cache_validation::script_operands
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const proto = { points: 40 };
const bump = {
  ["f"]: function(n) {
    return n + 2;
  },
};
let total = 0;
for (let item of [{ __proto__: proto }]) {
  if (/ok/u.test("ok")) total += bump.f(...[item.points]);
}
checkEval(total, "42");


;__ce.end(undefined);

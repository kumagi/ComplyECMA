/*---
description: brimstone language/expression/yield/yield_value_assigned_to_parameter.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

function* g(x) {
  x = yield x;
  return x;
}

const it = g(1);
assert.sameValue(it.next().value, 1);

const result = it.next(99);
assert.sameValue(result.value, 99);
assert.sameValue(result.done, true);

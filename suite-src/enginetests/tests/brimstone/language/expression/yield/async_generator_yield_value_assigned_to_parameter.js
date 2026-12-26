/*---
description: brimstone language/expression/yield/async_generator_yield_value_assigned_to_parameter.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

async function* g(x) {
  x = yield x;
  return x;
}

const it = g(5);
it.next()
  .then(function (first) {
    assert.sameValue(first.value, 5);
    assert.sameValue(first.done, false);
    return it.next(99);
  })
  .then(function (second) {
    assert.sameValue(second.value, 99);
    assert.sameValue(second.done, true);
  })
  .then($DONE, $DONE);

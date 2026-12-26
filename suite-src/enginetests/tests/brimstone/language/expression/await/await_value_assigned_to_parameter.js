/*---
description: brimstone language/expression/await/await_value_assigned_to_parameter.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

async function f(x) {
  x = await x;
  return x;
}

f(3)
  .then(function (value) {
    assert.sameValue(value, 3);
  })
  .then($DONE, $DONE);

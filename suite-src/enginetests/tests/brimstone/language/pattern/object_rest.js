/*---
description: brimstone language/pattern/object_rest.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

// ToPropertyKey on a computed property is called exactly once
(function ComputedSingleToPropertyKey() {
  let count = 0;
  const probe = {
    toString() {
      count++;
      return "f";
    }
  }

  const { [probe]: x, ...y } = {};

  assert.sameValue(count, 1);  
})();

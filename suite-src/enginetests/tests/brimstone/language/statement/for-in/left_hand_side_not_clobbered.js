/*---
description: brimstone language/statement/for-in/left_hand_side_not_clobbered.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

var a1 = 10;
for (a1 in {});
assert.sameValue(a1, 10);

var a2 = 20;
for (a2 in { prop: 1 });
assert.sameValue(a2, 'prop');

(function() {
  var a3 = 30;
  for (a3 in {});
  assert.sameValue(a3, 30);
})();

(function() {
  var a4 = 40;
  for (a4 in { prop: 1 });
  assert.sameValue(a4, 'prop');
})();
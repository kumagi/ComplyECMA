/*---
description: brimstone annexB/language/expression/assignment/call_assignment.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

function f() {
  return 2;
}

// Assignment to a call expression does not write to the destination before throwing
function callAssign() {
  let a = 1;
  try {
    a = f() = 3;
  } catch (e) {
    assert(e instanceof ReferenceError);
  }
  return a;
}
assert.sameValue(callAssign(), 1);


// Update expression on a call expression does not write to the destination before throwing
function callUpdate() {
  let a = 1;
  try {
    a = f()++;
  } catch (e) {
    assert(e instanceof ReferenceError);
  }
  return a;
}
assert.sameValue(callUpdate(), 1);

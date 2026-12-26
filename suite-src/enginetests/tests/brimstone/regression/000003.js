/*---
description: brimstone regression/000003.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

function test(key2) {
  const key1 = "foo";

  class C {
    [key1]() {
      return 11;
    }
    [key2]() {
      return 12;
    }
  }

  const c = new C();

  assert.sameValue(c.foo(), 11);
  assert.sameValue(c.bar(), 12);
}

test("bar");
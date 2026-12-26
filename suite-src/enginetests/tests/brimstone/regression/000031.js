/*---
description: brimstone regression/000031.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

class Uncaptured extends Object {
  constructor() {
    let t = 1;
    try {
      t = this;
    } catch {}
    assert.sameValue(t, 1);
    super();
  }
}
new Uncaptured();

class Captured extends Object {
  constructor() {
    let t = 1;
    try {
      t = this;
    } catch {}
    assert.sameValue(t, 1);
    super();
    // Force `this` to be captured
    (() => this)();
  }
}
new Captured();

class InEval extends Object {
  constructor() {
    eval(`
      let t = 1;
      try {
        t = this;
      } catch {}
      assert.sameValue(t, 1);
    `);
    super();
  }
}
new InEval();

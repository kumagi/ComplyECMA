/*---
description: jit parser/bug-888002-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Constant folding doesn't affect non-strict delete.

(function (x) {
    // These senseless delete-expressions are legal. Per ES5.1 11.4.1 step 2,
    // each one does nothing and returns true.
    assertEq(delete (1 ? x : x), true);
    assertEq(delete (0 || x), true);
    assertEq(delete (1 && x), true);

    // This one is legal too, but returns false.
    assertEq(delete x, false);
}());

;__ce.end(undefined);

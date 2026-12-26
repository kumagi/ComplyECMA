/*---
description: brimstone regression/000021.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert.sameValue(/^(x)?\1y$/.exec("xy"), null);
assert.compareArray(/^(x)?\1y$/.exec("y"), ["y", undefined]);
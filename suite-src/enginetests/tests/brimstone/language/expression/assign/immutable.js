/*---
description: brimstone language/expression/assign/immutable.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

// TDZ check throws ReferenceError before immutable TypeError
assert.throws(ReferenceError, () => { c1 = 1 });
const c1 = 2;
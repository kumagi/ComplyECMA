/*---
description: brimstone regression/000011.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

const a = new BigInt64Array(1);

a[0] = -9223372036854775808n;
assert.sameValue(a[0], -9223372036854775808n);

a[0] = 9223372036854775808n;
assert.sameValue(a[0], -9223372036854775808n);

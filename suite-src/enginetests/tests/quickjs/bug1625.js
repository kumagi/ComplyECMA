/*---
description: qjs bug1625.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
assertThrows(TypeError, () => new BigInt64Array().with());
assertThrows(TypeError, () => new BigInt64Array().with(0, 1));
assertThrows(RangeError, () => new BigInt64Array().with(0, BigInt(10)));
;__ce.end(undefined);

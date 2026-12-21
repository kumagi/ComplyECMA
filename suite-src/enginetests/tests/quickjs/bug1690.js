/*---
description: qjs bug1690.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
assertThrows(TypeError, function () {new Int8Array(new BigInt64Array());});
assertThrows(TypeError, function () {new Int8Array(new BigUint64Array());});
assertThrows(TypeError, function () {new BigInt64Array(new Int8Array());});
assertThrows(TypeError, function () {new BigUint64Array(new Int8Array());});
;__ce.end(undefined);

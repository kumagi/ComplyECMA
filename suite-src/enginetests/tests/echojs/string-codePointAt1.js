/*---
description: echojs string-codePointAt1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

console.log("ABC".codePointAt(1)); // 66
console.log("\uD800\uDC00".codePointAt(0)); // 65536
console.log("XYZ".codePointAt(42)); // undefined

;__ce.end("66\n65536\nundefined\n");

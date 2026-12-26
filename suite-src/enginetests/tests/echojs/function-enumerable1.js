/*---
description: echojs function-enumerable1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function f() {}

for (var k in f) console.log(k);

;__ce.end("");

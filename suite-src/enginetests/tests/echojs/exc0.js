/*---
description: echojs exc0.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = 0;
try {
    throw 5;
} catch (e) {
    a = e;
}
console.log(a);

;__ce.end("5\n");

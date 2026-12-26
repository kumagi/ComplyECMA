/*---
description: echojs iife2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var i;
var total = 0;
for (i = 0; i < 100; i = i + 1) {
    (function () {
        total = total + i;
    })();
}
console.log(total);

;__ce.end("4950\n");

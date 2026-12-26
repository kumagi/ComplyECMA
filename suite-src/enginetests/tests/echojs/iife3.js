/*---
description: echojs iife3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var i = 10;
var total = (function () {
    return i;
})();
console.log(total);

;__ce.end("10\n");

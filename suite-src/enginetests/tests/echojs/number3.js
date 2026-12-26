/*---
description: echojs number3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log(Object.prototype.toString.call(Number.prototype));
console.log(Object.prototype.toString.call(Number.__proto__));

;__ce.end("[object Number]\n[object Function]\n");

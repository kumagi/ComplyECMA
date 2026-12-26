/*---
description: echojs array16.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log(Object.prototype.toString.call([].__proto__));
console.log(Object.prototype.toString.call([].__proto__.__proto__));
console.log(Object.prototype.toString.call([].__proto__.__proto__.__proto__));

;__ce.end("[object Array]\n[object Object]\n[object Null]\n");

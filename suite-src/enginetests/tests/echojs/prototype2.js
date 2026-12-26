/*---
description: echojs prototype2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function a() {}

var toString = Object.prototype.toString;

if (typeof console !== "undefined") var print = console.log;

print("1: " + toString.call(a.prototype));
print("2: " + toString.call(a.__proto__));

print("3: " + (a.__proto__ === Object.prototype));
print("4: " + (a.__proto__ === Object.__proto__));

print("5: " + (a.prototype.constructor === a));

print("6: " + (a.__proto__ === Function.prototype));
print("7: " + (a.__proto__ === Function.__proto__));

;__ce.end("1: [object Object]\n2: [object Function]\n3: false\n4: true\n5: true\n6: true\n7: true\n");

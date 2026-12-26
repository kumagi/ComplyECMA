/*---
description: echojs defineProperties1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = {};

Object.defineProperties(a, {
    foo: { value: 10, configurable: true, writable: false, enumerable: false },
    bar: { value: 5, configurable: true, writable: false, enumerable: false },
});

console.log(a.foo);
console.log(a.bar);

;__ce.end("10\n5\n");

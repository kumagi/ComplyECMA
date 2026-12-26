/*---
description: echojs defineProperties2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = {};

var props = {
    bar: { value: 5, configurable: true, writable: false, enumerable: false },
};

Object.defineProperty(props, "foo", {
    value: 10,
    configurable: true,
    writable: false,
    enumerable: false,
});

Object.defineProperties(a, props);

console.log(a.foo);
console.log(a.bar);

;__ce.end("undefined\n5\n");

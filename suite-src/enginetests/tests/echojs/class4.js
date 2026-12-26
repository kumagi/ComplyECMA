/*---
description: echojs class4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm
// methods aren't enumerable from kangax
class C {
    foo() {}
    static bar() {}
}
console.log(!C.prototype.propertyIsEnumerable("foo") && !C.propertyIsEnumerable("bar"));

;__ce.end("true\n");

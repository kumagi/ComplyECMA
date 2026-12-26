/*---
description: echojs boolean-subclassing1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

// "Boolean is subclassable" from kangax
function test() {
    class C extends Boolean {}
    var c = new C(true);
    return c instanceof Boolean && c == true;
}
console.log(test());

;__ce.end("true\n");

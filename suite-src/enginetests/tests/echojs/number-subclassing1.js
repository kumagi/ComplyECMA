/*---
description: echojs number-subclassing1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// need to figure out babel error here
// generator: none

// "Number is subclassable" from kangax
function test() {
    class C extends Number {}
    var c = new C(6);
    return c instanceof Number && +c === 6;
}
console.log(test());

;__ce.end("true\n");

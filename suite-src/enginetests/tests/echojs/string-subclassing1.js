/*---
description: echojs string-subclassing1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

// "String is subclassable" from kangax
function test() {
    class C extends String {}
    var c = new C("golly");
    return c instanceof String && c + "" === "golly" && c[0] === "g" && c.length === 5;
}
console.log(test());

;__ce.end("true\n");

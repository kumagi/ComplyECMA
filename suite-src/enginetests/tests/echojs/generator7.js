/*---
description: echojs generator7.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm
// "%GeneratorPrototype%.throw" from kangax

var passed = false;
function* generator() {
    try {
        yield 5;
        yield 6;
    } catch (e) {
        passed = e === "foo";
    }
}
var iterator = generator();
iterator.next();
iterator.throw("foo");
console.log(passed);

;__ce.end("true\n");

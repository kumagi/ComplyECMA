/*---
description: echojs generator9.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm
// "yield operator precedence" from kangax

var passed;
function* generator() {
    passed = yield 0 ? true : false;
}
var iterator = generator();
iterator.next();
iterator.next(true);
console.log(passed);

;__ce.end("true\n");

/*---
description: echojs arrow3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

// lexical "arguments" binding from kangax
var f = (function () {
    return (z) => arguments[0];
})(5);
console.log(f(6) === 5);

;__ce.end("true\n");

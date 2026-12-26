/*---
description: echojs computed-props3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

var x = "y";
function foo() {
    return { [x]: 1 };
}

console.log(foo()[x] === 1);

;__ce.end("true\n");

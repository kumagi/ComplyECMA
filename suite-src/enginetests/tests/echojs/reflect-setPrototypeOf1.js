/*---
description: echojs reflect-setPrototypeOf1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

function test(l) {
    try {
        console.log(l());
    } catch (e) {
        console.log(e);
    }
}

var a = {};
var b = {};

test(() => Reflect.getPrototypeOf(a) !== b);
Reflect.setPrototypeOf(a, b);
test(() => Reflect.getPrototypeOf(a) === b);

;__ce.end("true\ntrue\n");

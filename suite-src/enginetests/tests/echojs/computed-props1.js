/*---
description: echojs computed-props1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

var x = "y";
console.log({ [x]: 1 }["y"] === 1);

var o = {
    [Symbol.toStringTag]: "Hey",
};

console.log(Object.prototype.toString.call(o));

;__ce.end("true\n[object Hey]\n");

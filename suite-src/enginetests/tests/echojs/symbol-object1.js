/*---
description: echojs symbol-object1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var symbol = Symbol();
var symbolObject = Object(symbol);

console.log(
    typeof symbolObject === "object" && symbolObject == symbol && symbolObject.valueOf() === symbol
);

;__ce.end("true\n");

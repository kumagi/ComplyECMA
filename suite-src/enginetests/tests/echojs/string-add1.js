/*---
description: echojs string-add1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function sayHi(x) {
    console.log(x + " world");
}

console.log("hello" + " world");

sayHi("hello");

;__ce.end("hello world\nhello world\n");

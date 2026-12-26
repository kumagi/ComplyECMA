/*---
description: echojs typeof2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function foo() {}

if (typeof foo === "function") {
    console.log("hello world");
}

;__ce.end("hello world\n");

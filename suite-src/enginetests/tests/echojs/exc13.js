/*---
description: echojs exc13.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function f() {
    throw "hello world";
}

try {
    f();
} catch (e) {
    console.log(e);
}

;__ce.end("hello world\n");

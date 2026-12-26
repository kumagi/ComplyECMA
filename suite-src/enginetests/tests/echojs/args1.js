/*---
description: echojs args1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function foo(a, b) {
    console.log(a);
    if (b == null) console.log("that's all");
}

foo("hello world");
foo("hello world", "goodbye world");

;__ce.end("hello world\nthat's all\nhello world\n");

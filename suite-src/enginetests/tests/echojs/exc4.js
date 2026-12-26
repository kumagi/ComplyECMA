/*---
description: echojs exc4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function f() {
    try {
        return "goodbye world";
    } finally {
        console.log("hello world");
    }
}

console.log(f());

;__ce.end("hello world\ngoodbye world\n");

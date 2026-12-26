/*---
description: echojs function-overriding1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function tryInvoke(f) {
    try {
        f();
    } catch (e) {
        console.log("f = null");
    }
}

function foo() {
    tryInvoke(f);

    function f() {
        console.log("hello world1");
    }

    tryInvoke(f);

    f = null;

    tryInvoke(f);

    function f() {
        console.log("hello world2");
    }

    tryInvoke(f);
}

foo();

;__ce.end("hello world2\nhello world2\nf = null\nf = null\n");

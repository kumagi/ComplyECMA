/*---
description: echojs function-overriding2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// node doesn't hoist block-scoped functions the way ejs does here
// generator: none

if (typeof console !== "undefined") var print = console.log;

function tryInvoke(f) {
    try {
        f();
    } catch (e) {
        print("f = null");
    }
}

function foo(x) {
    f();

    if (x < 5) {
        function f() {
            print("hello world");
        }
    } else {
        function f() {
            print("hello world2");
        }
    }

    f();
}

foo(1);
foo(27);

;__ce.end("hello world2\nhello world2\nhello world2\nhello world2\n");

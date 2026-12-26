/*---
description: echojs switch1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function foo(x) {
    console.log("before");
    switch (x) {
        case 0:
            console.log("hello");
            break;
        case 1:
            console.log("world.");
            break;
        case 2:
            console.log("goodbye");
            break;
        default:
            console.log("world.");
            break;
    }
    console.log("after");
}

foo(0);
foo(1);
foo(2);
foo(3);

;__ce.end("before\nhello\nafter\nbefore\nworld.\nafter\nbefore\ngoodbye\nafter\nbefore\nworld.\nafter\n");

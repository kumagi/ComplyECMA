/*---
description: echojs exc16.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function foo() {
    try {
        return 5;
    } catch (e) {
    } finally {
        console.log("hello");
    }
}

function bar() {
    try {
        return 10;
    } catch (e) {
    } finally {
        console.log("world");
    }
}

foo();
bar();

;__ce.end("hello\nworld\n");

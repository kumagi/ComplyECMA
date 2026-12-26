/*---
description: echojs exc8.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function foo() {
    try {
        return 40;
    } finally {
        return 42;
    }
}

console.log(foo());

;__ce.end("42\n");

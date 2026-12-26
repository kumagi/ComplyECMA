/*---
description: echojs exc9.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function foo() {
    try {
        try {
            return 40;
        } finally {
            return 42;
        }
    } finally {
        return 44;
    }
}

console.log(foo());

;__ce.end("44\n");

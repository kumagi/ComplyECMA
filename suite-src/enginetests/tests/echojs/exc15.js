/*---
description: echojs exc15.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
outer: while (true) {
    try {
        inner: while (true) {
            try {
                break outer;
            } catch (e) {
                console.log("inner catch");
            }
        }
    } finally {
        console.log("outer finally");
    }
}
console.log("done");

;__ce.end("outer finally\ndone\n");

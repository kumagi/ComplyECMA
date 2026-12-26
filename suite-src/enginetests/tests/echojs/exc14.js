/*---
description: echojs exc14.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
outer: while (true) {
    try {
        inner: while (true) {
            try {
                break outer;
            } finally {
                console.log("inner finally");
            }
        }
    } finally {
        console.log("outer finally");
    }
}
console.log("done");

;__ce.end("inner finally\nouter finally\ndone\n");

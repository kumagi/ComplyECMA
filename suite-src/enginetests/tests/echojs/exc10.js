/*---
description: echojs exc10.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log("before while");
while (true) {
    try {
        console.log("inside try");
        break;
    } finally {
        console.log("out of try");
    }
}
console.log("out of while");

;__ce.end("before while\ninside try\nout of try\nout of while\n");

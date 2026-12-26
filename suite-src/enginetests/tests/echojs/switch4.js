/*---
description: echojs switch4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function test(s) {
    switch (s) {
        case "undefined":
            console.log("hi");
            break;
        default:
            console.log("bye");
            break;
    }
}

test("undefined");
test("xundefined".substr(1, 15));
test("undef" + "ined");

;__ce.end("hi\nhi\nhi\n");

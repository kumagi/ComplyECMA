/*---
description: echojs shortcircuit1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function fail(rv) {
    console.log("FAIL");
    return rv;
}

var s = "hi";

if (typeof s !== "string" && fail(true)) {
} else {
    console.log("PASS");
}

if (typeof s === "string" || fail(false)) {
    console.log("PASS");
} else {
}

;__ce.end("PASS\nPASS\n");

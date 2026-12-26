/*---
description: echojs typedarray0.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
try {
    Int8Array();
    console.log("no exception");
} catch (e) {
    console.log(e.name);
}

;__ce.end("TypeError\n");

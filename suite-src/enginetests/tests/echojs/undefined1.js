/*---
description: echojs undefined1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var foo;

// foo is undefined, so this check should fail
if (foo) console.log("failed");
else console.log("passed");

;__ce.end("passed\n");

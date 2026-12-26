/*---
description: echojs string-match1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log("ref: refs/heads/master".match("ref: (refs/heads/.+)")[1]);

;__ce.end("refs/heads/master\n");

/*---
description: echojs string-replace4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log("hello, world".replace(/(hello)/, "yo $1"));

;__ce.end("yo hello, world\n");

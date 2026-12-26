/*---
description: echojs string-length1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log("hi".length);
console.log(String("hi").length);
console.log(new String("hi").length);

;__ce.end("2\n2\n2\n");

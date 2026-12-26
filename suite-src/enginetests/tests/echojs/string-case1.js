/*---
description: echojs string-case1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log("hi".toUpperCase());
console.log("hi".toUpperCase().toLowerCase());

var str = "delegate";
console.log("set" + str[0].toUpperCase() + str.slice(1));

;__ce.end("HI\nhi\nsetDelegate\n");

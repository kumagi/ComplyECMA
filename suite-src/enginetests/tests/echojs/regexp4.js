/*---
description: echojs regexp4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var str = "a1a2a3a4a5";
str = str.replace(/\d/g, "");
console.log("'" + str + "'");

var str = "a1a2a3a4a5";
str = str.replace(new RegExp("\\d", "g"), "");
console.log("'" + str + "'");

;__ce.end("'aaaaa'\n'aaaaa'\n");

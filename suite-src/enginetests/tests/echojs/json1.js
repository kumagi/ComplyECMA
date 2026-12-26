/*---
description: echojs json1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
if (typeof console !== "undefined") var print = console.log;
print(JSON.parse("true"));
print(JSON.parse("false"));
print(JSON.parse("1.456"));
print(JSON.parse(null));

;__ce.end("true\nfalse\n1.456\nnull\n");

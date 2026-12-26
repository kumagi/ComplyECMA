/*---
description: echojs object8.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
if (typeof console == "object") var print = console.log;

var a = { b: 15 };

var desc = Object.getOwnPropertyDescriptor(a, "b");
print(desc.value);
print(desc.configurable);
print(desc.writable);
print(desc.enumerable);

;__ce.end("15\ntrue\ntrue\ntrue\n");

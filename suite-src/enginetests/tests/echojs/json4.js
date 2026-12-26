/*---
description: echojs json4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
if (typeof console !== "undefined") var print = console.log;
var a = { b: 1, c: 2, d: 3, e: 4, f: 5 };
print(JSON.stringify(a, Object.getOwnPropertyNames(a), 2));
print(JSON.stringify(a));

;__ce.end("{\n  \"b\": 1,\n  \"c\": 2,\n  \"d\": 3,\n  \"e\": 4,\n  \"f\": 5\n}\n{\"b\":1,\"c\":2,\"d\":3,\"e\":4,\"f\":5}\n");

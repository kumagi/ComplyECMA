/*---
description: go-quickjs TestDecodeIntoStruct
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(({name: "Ada", age: 36, tags: ["math", "code"]}), "[object Object]");

;__ce.end(undefined);

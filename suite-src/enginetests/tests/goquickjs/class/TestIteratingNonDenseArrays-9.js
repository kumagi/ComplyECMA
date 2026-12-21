/*---
description: go-quickjs TestIteratingNonDenseArrays
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [, 1]; checkEval([...a].map(String).join(","), "undefined,1");

;__ce.end(undefined);

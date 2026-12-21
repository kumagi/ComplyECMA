/*---
description: go-quickjs TestArrayToLocaleString
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([1, undefined, 2].toLocaleString(), "1,,2");

;__ce.end(undefined);

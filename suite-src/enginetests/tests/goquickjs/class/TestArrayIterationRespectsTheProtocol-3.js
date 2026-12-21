/*---
description: go-quickjs TestArrayIterationRespectsTheProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([...[1, 2, 3]].join(","), "1,2,3");

;__ce.end(undefined);

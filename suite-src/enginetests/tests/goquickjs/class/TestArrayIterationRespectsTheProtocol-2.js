/*---
description: go-quickjs TestArrayIterationRespectsTheProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [1, 2]; a[Symbol.iterator] = function* () { yield 7; };
		  checkEval([...a].join(","), "7");

;__ce.end(undefined);

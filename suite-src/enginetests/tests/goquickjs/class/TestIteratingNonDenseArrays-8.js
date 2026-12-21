/*---
description: go-quickjs TestIteratingNonDenseArrays
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.defineProperty(Array.prototype, 0, {value: "p", configurable: true});
		  var a = [, 1]; checkEval([...a].join(","), "p,1");

;__ce.end(undefined);

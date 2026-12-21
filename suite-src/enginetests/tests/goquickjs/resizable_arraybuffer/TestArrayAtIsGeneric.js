/*---
description: go-quickjs TestArrayAtIsGeneric
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([Object.freeze([1, 2]).at(0), Array.prototype.at.call({length: 1, 0: 5}, 0), [, 7].at(1),
		   Array.prototype.at.call("ab", -1), Array.prototype.at.call(new Uint8Array([1, 2, 3]), -1),
		   [1].at(1), [].at(0)].join(), "1,5,7,b,3,,");

;__ce.end(undefined);

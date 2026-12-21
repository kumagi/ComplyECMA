/*---
description: go-quickjs TestIteratingNonDenseArrays
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [1]; var out = [];
		  for (const x of a) { out.push(x); if (a.length < 3) a.push(a.length + 1); }
		  checkEval(out.join(","), "1,2,3");

;__ce.end(undefined);

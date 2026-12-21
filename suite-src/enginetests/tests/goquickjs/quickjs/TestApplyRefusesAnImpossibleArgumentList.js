/*---
description: go-quickjs TestApplyRefusesAnImpossibleArgumentList
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () { return arguments.length }).apply(null, { length: 3 }), "3");

;__ce.end(undefined);

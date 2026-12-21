/*---
description: go-quickjs TestErrorStaysInItsRuntime
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () { const e = new RangeError("from A"); e.secret = {x: 1}; throw e }), "function () { const e = new RangeError(\"from A\"); e.secret = {x: 1}; throw e }");

;__ce.end(undefined);

/*---
description: go-quickjs TestCallContext
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(function spin(n) { for (;;) {} })
;
(function (a, b) { return this.base + a + b })
;
({base: 10})
;
checkEval(1 + 1, "2");
checkEval((function () { throw new RangeError("boom") }), "function () { throw new RangeError(\"boom\") }");

;__ce.end(undefined);

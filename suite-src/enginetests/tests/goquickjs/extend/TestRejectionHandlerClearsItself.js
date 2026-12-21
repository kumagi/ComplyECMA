/*---
description: go-quickjs TestRejectionHandlerClearsItself
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Promise.reject("first"); checkEval(Promise.reject("second"), "[object Promise]");

;__ce.end(undefined);

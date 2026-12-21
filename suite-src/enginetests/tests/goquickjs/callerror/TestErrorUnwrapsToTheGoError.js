/*---
description: go-quickjs TestErrorUnwrapsToTheGoError
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () { fail() }), "function () { fail() }");

;__ce.end(undefined);

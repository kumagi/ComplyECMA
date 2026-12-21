/*---
description: go-quickjs TestNestedDeadlineStopsOnlyTheCall
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () { for (;;) {} }), "function () { for (;;) {} }");

;__ce.end(undefined);

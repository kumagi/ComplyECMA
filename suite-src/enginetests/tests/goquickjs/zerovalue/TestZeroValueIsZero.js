/*---
description: go-quickjs TestZeroValueIsZero
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
0
;
checkEval(-0, "0");
"0"
;
checkEval(undefined, "undefined");

;__ce.end(undefined);

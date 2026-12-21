/*---
description: go-quickjs TestDecodeIntoNativeTypes
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
42
;
"text"
;
checkEval(1.5, "1.5");
checkEval(true, "true");
checkEval([1,2,3], "1,2,3");
checkEval(({a: 1, b: 2}), "[object Object]");

;__ce.end(undefined);

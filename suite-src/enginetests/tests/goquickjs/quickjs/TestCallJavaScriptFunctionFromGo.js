/*---
description: go-quickjs TestCallJavaScriptFunctionFromGo
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("function double(n) { return n * 2; }"), "undefined");

;__ce.end(undefined);

/*---
description: go-quickjs TestDirectEvalVarBelongsToTheCaller
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
eval("var top = 1"); checkEval(String(globalThis.top), "1");

;__ce.end(undefined);

/*---
description: go-quickjs TestCodeGenerationCanBeDisabled
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
eval("1+1")
;
checkEval(new Function("a", "return a*2")(21), "42");

;__ce.end(undefined);

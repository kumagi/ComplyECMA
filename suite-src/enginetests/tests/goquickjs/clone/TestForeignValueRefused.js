/*---
description: go-quickjs TestForeignValueRefused
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
({a: 41})
;
(function () { return 1 })
;
"a string of a"
;
new ArrayBuffer(8)
;
checkEval(41, "41");

;__ce.end(undefined);

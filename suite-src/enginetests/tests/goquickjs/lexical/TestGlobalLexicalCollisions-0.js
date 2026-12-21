/*---
description: go-quickjs TestGlobalLexicalCollisions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = 1
;
checkThrows("SyntaxError", "var a = 2");

;__ce.end(undefined);

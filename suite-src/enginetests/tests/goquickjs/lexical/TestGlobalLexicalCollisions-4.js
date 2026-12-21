/*---
description: go-quickjs TestGlobalLexicalCollisions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let e = 1
;
checkThrows("SyntaxError", "function e() {}");

;__ce.end(undefined);

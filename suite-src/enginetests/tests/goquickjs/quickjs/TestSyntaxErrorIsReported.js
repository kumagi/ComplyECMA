/*---
description: go-quickjs TestSyntaxErrorIsReported
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function ( {");

;__ce.end(undefined);

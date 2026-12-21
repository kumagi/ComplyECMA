/*---
description: go-quickjs TestModuleDeclarationErrors
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var smoosh; function smoosh() {}"), "undefined");

;__ce.end(undefined);

/*---
description: go-quickjs TestModuleLexicalDeadZone
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("let scriptLet = 7;"), "undefined");

;__ce.end(undefined);

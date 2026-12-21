/*---
description: go-quickjs TestRegExpSyntaxErrorIsThrown
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try { new RegExp(\"(\") } catch (e) { e.name }"), "SyntaxError");

;__ce.end(undefined);

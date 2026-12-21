/*---
description: go-quickjs TestGlobalLexicalEnvironment
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = 1; const b = 2; class C {}
;
checkEval(a + b, "3");
typeof C
;
String(globalThis.a) + "," + ("a" in globalThis)
;
checkEval((0, eval)("a"), "1");
var f = function () { return eval("a") }; checkEval(f(), "1");
function g() { return a } checkEval(g(), "1");
a = 9; checkEval(a, "9");
try { b = 1 } catch (e) { e.constructor.name }
;
checkEval(String(delete a), "false");

;__ce.end(undefined);

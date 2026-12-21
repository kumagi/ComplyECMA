/*---
description: lumen tests::symbols
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof Symbol()
;
checkEval(typeof Symbol.iterator, "symbol");
checkEval(Symbol('x') === Symbol('x'), "false");
var s = Symbol('d'); checkEval(s.description, "d");
var s = Symbol(); var o = {}; o[s] = 7; checkEval(o[s], "7");
var s = Symbol(); var o = {[s]:1, a:2}; checkEval(Object.keys(o).join(','), "a");
var s = Symbol(); var o = {[s]:1}; checkEval(Object.getOwnPropertySymbols(o).length, "1");
checkEval(Symbol.for('k') === Symbol.for('k'), "true");
checkEval(String(Symbol('hi')), "Symbol(hi)");
checkEval(Symbol('z').toString(), "Symbol(z)");

;__ce.end(undefined);

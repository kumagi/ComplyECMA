/*---
description: go-quickjs TestStrictAssignmentToAnUnresolvableName
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("\"use strict\"\n\t\t  try { undeclared = (globalThis.undeclared = 5); \"no throw\" }\n\t\t  catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(1, function () {
checkEval((0, eval)("\"use strict\"; try { missing = 1; \"no throw\" } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(2, function () {
checkEval((0, eval)("\"use strict\"\n\t\t  try { s = (new Number(\"a\")).toFixed(Infinity); \"no throw\" }\n\t\t  catch (e) { e.constructor.name }"), "RangeError");
});

testCase(3, function () {
"use strict"; globalThis.declared = 1; declared = 2; checkEval(String(globalThis.declared), "2");
});

testCase(4, function () {
"use strict"; var v = 1; v = 2; checkEval(String(v), "2");
});

testCase(5, function () {
"use strict"; let l = 1; l = 2; checkEval(String(l), "2");
});

testCase(6, function () {
checkEval((function () { "use strict"; var inner = 1; inner = 2; return String(inner) })(), "2");
});

testCase(7, function () {
sloppy = 5; checkEval(String(sloppy), "5");
});

testCase(8, function () {
"use strict"; globalThis.fn = null; fn = function () {}; checkEval(fn.name, "fn");
});

testCase(9, function () {
"use strict"; globalThis.fn2 = null; (fn2) = function () {}; checkEval(String(fn2.name), "");
});

;__ce.end(undefined);

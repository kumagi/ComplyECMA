/*---
description: go-quickjs TestAssignToConst
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("const c = 1; try { c = 2 } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("const c = 1; try { c++ } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
checkEval((0, eval)("const c = 1; try { c += 1 } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
checkEval((0, eval)("const c = 1; try { [c] = [2] } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
checkEval((0, eval)("const c = 1; try { ({a: c} = {a: 2}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
checkEval((0, eval)("const c = 1; try { for ({a: c} of [{a: 2}]) {} } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
const c = 1; var n = 0;
		  try { for ({a: c} of [{a: 2}]) { n++ } } catch (e) {} checkEval(String(n), "0");
});

testCase(7, function () {
const c = 1; function f() { c = 2 } checkEval("parsed", "parsed");
});

testCase(8, function () {
checkEval((0, eval)("const c = 1; function f() { c = 2 }\n\t\t  try { f() } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(9, function () {
checkEval((0, eval)("\"use strict\"; const c = 1; try { c = 2 } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(10, function () {
const c = 1; checkEval(String(c), "1");
});

testCase(11, function () {
let l = 1; l = 2; checkEval(String(l), "2");
});

;__ce.end(undefined);

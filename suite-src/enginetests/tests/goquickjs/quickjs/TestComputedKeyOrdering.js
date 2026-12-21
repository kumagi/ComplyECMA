/*---
description: go-quickjs TestComputedKeyOrdering
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("var b = null, p = {toString: function () { throw new Error(\"key\") }};\n\t\t  try { b[p] } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("var b = null, p = {toString: function () { throw new Error(\"key\") }};\n\t\t  try { b[p] = 1 } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
checkEval((0, eval)("var b = null, p = {toString: function () { throw new Error(\"key\") }};\n\t\t  try { b[p] ^= 1 } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
checkEval((0, eval)("var b = null, p = {toString: function () { throw new Error(\"key\") }};\n\t\t  try { b[p]++ } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
checkEval((0, eval)("var b = null;\n\t\t  try { b[(function () { throw new RangeError() })()] } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(5, function () {
var o = {}; o[{toString: function () { return "k" }}] = 5; checkEval(String(o.k), "5");
});

;__ce.end(undefined);

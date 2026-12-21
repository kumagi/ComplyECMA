/*---
description: go-quickjs TestNormalizeIsAccepted
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof "".normalize, "function");
});

testCase(1, function () {
checkEval(String.prototype.normalize.length + "", "0");
});

testCase(2, function () {
checkEval("abc".normalize("NFC"), "abc");
});

testCase(3, function () {
checkEval("abc".normalize(), "abc");
});

testCase(4, function () {
checkEval((0, eval)("try { \"a\".normalize(\"NFX\") } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(5, function () {
var f = {toString: function () { return "NFC" }}; checkEval("a".normalize(f), "a");
});

testCase(6, function () {
checkEval((0, eval)("try { \"a\".normalize(Symbol()) } catch (e) { e.constructor.name }"), "TypeError");
});

;__ce.end(undefined);

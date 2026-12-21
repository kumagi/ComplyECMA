/*---
description: go-quickjs TestStringToStringIsNotGeneric
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { String.prototype.toString.call(1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("try { String.prototype.valueOf.call(1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
checkEval((0, eval)("try { String.prototype.toString.call({}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
checkEval((0, eval)("try { String.prototype.valueOf.call(null) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
checkEval(String.prototype.toString.call(new String("ab")), "ab");
});

testCase(5, function () {
checkEval(String.prototype.valueOf.call("ab"), "ab");
});

testCase(6, function () {
checkEval(String.prototype.charAt.call(12, 1), "2");
});

testCase(7, function () {
checkEval([String.prototype.padStart.length, String.prototype.padEnd.length].join(","), "1,1");
});

;__ce.end(undefined);

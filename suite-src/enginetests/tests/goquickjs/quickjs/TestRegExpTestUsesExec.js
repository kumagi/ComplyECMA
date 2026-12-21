/*---
description: go-quickjs TestRegExpTestUsesExec
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var re = /a/; re.exec = () => null; checkEval(re.test("a"), "false");
});

testCase(1, function () {
var n = 0, re = /a/; re.exec = function (s) { n++; return RegExp.prototype.exec.call(this, s) }; checkEval(re.test("xa") + " " + n, "true 1");
});

testCase(2, function () {
class R extends RegExp { exec() { return {} } }; checkEval(new R("z").test("a"), "true");
});

testCase(3, function () {
checkEval((0, eval)("var re = /a/; re.exec = () => 1; try { re.test(\"a\") } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
checkEval((0, eval)("try { RegExp.prototype.test.call(1, \"a\") } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
var re = /(b)/g; re.test("abcb"); checkEval(re.lastIndex + " " + RegExp.$1, "2 b");
});

;__ce.end(undefined);

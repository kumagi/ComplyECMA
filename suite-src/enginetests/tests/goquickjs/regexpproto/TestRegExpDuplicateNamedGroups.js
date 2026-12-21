/*---
description: go-quickjs TestRegExpDuplicateNamedGroups
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify(/(?<x>a)|(?<x>b)/.exec("b").groups), "{\"x\":\"b\"}");
});

testCase(1, function () {
checkEval(/(?<x>a)|(?<x>b)/.exec("a").length, "3");
});

testCase(2, function () {
checkEval(Object.keys(/(?<y>a)(?<x>a)|(?<x>b)(?<y>b)/.exec("bb").groups).join(), "y,x");
});

testCase(3, function () {
checkEval("b".replace(/(?<x>a)|(?<x>b)/, "[$<x>]"), "[b]");
});

testCase(4, function () {
checkEval(String(/(?:(?<x>a)|(?<x>b))\k<x>/.test("bb")), "true");
});

testCase(5, function () {
checkEval(String(/(?:(?<x>a)|(?<x>b))\k<x>/.test("ba")), "false");
});

testCase(6, function () {
checkEval(JSON.stringify(/(?<x>a)|(?<x>b)/d.exec("b").indices.groups.x), "[0,1]");
});

testCase(7, function () {
checkEval(JSON.stringify(/(?:(?<x>a)|(?<y>a)(?<x>b))(?:(?<z>c)|(?<z>d))/.exec("abd").groups), "{\"x\":\"b\",\"y\":\"a\",\"z\":\"d\"}");
});

testCase(8, function () {
checkEval((0, eval)("try { new RegExp(\"(?<x>a)(?<x>b)\") } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(9, function () {
checkEval((0, eval)("try { new RegExp(\"(?<x>a)|((?<x>b)(?<x>c))\") } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(10, function () {
checkEval((0, eval)("try { new RegExp(\"(?:(?<x>a)|b)(?<x>c)\") } catch (e) { e.constructor.name }"), "SyntaxError");
});

;__ce.end(undefined);

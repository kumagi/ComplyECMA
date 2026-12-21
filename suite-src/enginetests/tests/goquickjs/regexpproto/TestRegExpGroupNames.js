/*---
description: go-quickjs TestRegExpGroupNames
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Object.keys(new RegExp("(?<\\u{1d4d1}rown>x)", "u").exec("x").groups).join(), "\ud835\udcd1rown");
});

testCase(1, function () {
checkEval(Object.keys(new RegExp("(?<\\u0041b>x)").exec("x").groups).join(), "Ab");
});

testCase(2, function () {
checkEval(new RegExp("(?<\\u0041b>x)").exec("x").groups.Ab, "x");
});

testCase(3, function () {
checkEval(new RegExp("\\k<\\u0041b>(?<Ab>x)").exec("x")[0], "x");
});

testCase(4, function () {
checkEval(/(?<a>x)(?<b>y)/.exec("xy").groups.b, "y");
});

testCase(5, function () {
checkEval((0, eval)("try { eval(\"/(?<a>x)(?<a>y)/\") } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(6, function () {
checkEval((0, eval)("try { eval(\"/(?<\\\\x41>a)/\") } catch (e) { e.constructor.name }"), "SyntaxError");
});

;__ce.end(undefined);

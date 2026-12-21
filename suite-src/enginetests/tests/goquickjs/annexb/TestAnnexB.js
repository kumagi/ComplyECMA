/*---
description: go-quickjs TestAnnexB
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(escape("a b"), "a%20b");
});

testCase(1, function () {
checkEval(escape("ሴ"), "%u1234");
});

testCase(2, function () {
checkEval(escape("@*_+-./"), "@*_+-./");
});

testCase(3, function () {
checkEval(unescape("a%20b"), "a b");
});

testCase(4, function () {
checkEval(unescape("%u1234") === "ሴ" + "", "true");
});

testCase(5, function () {
checkEval(unescape("%zz"), "%zz");
});

testCase(6, function () {
checkEval(unescape(escape("Ünïcødé ✓")), "Ünïcødé ✓");
});

testCase(7, function () {
checkEval("x".anchor("y"), "<a name=\"y\">x</a>");
});

testCase(8, function () {
checkEval("x".anchor('a"b'), "<a name=\"a&quot;b\">x</a>");
});

testCase(9, function () {
checkEval("x".link("u"), "<a href=\"u\">x</a>");
});

testCase(10, function () {
checkEval("x".bold(), "<b>x</b>");
});

testCase(11, function () {
checkEval("x".fixed(), "<tt>x</tt>");
});

testCase(12, function () {
checkEval("x".fontsize(3), "<font size=\"3\">x</font>");
});

testCase(13, function () {
checkEval(String(new Date(Date.UTC(1999, 0, 1)).getUTCFullYear() - 1900), "99");
});

testCase(14, function () {
var d = new Date(0); d.setYear(99); checkEval(String(d.getFullYear()), "1999");
});

testCase(15, function () {
var d = new Date(0); d.setYear(2005); checkEval(String(d.getFullYear()), "2005");
});

testCase(16, function () {
checkEval(String(new Date(0).toGMTString() === new Date(0).toUTCString()), "true");
});

testCase(17, function () {
checkEval((function () { { function f() {} } return typeof f; })(), "function");
});

testCase(18, function () {
checkEval((function () { if (true) function f() {} return typeof f; })(), "function");
});

testCase(19, function () {
checkEval((function () { { function f() { return 1; } } return f(); })() + "", "1");
});

testCase(20, function () {
checkEval((function () { var before = typeof f; { function f() {} } return before; })(), "undefined");
});

testCase(21, function () {
{ function g() {} } checkEval(typeof g, "function");
});

testCase(22, function () {
checkEval((function () { "use strict"; { function f() {} } return typeof f; })(), "undefined");
});

testCase(23, function () {
checkEval((function () { { async function f() {} } return typeof f; })(), "undefined");
});

testCase(24, function () {
checkEval((function () { { function* f() {} } return typeof f; })(), "undefined");
});

testCase(25, function () {
checkEval((function () { { let f = 1; { function f() {} } } return typeof f; })(), "undefined");
});

testCase(26, function () {
{ let f = 1; { function f() {} } } checkEval(typeof f, "undefined");
});

testCase(27, function () {
checkEval((function () { for (let f of [1]) { function g() {} } return typeof g; })(), "function");
});

testCase(28, function () {
checkThrows("SyntaxError", "\"use strict\"; if (true) function f() {}");
});

;__ce.end(undefined);

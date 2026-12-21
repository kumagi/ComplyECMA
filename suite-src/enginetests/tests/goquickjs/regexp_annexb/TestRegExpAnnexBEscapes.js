/*---
description: go-quickjs TestRegExpAnnexBEscapes
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(/\b(\w+) \2\b/.test("the the")), "false");
});

testCase(1, function () {
checkEval([/(a)\2/.test("a\x02"), /\8/.test("8"), /(a)\1/.test("aa")].join(), "true,true,true");
});

testCase(2, function () {
checkEval([/\k<a>\1/.test("k<a>\x01"), /\1(b)\k<a>/.test("bk<a>")].join(), "true,true");
});

testCase(3, function () {
checkEval([/\c /.test("\\c "), /\c /.test("c "), /\cа/.test("\\cа")].join(), "true,false,true");
});

testCase(4, function () {
var re = /[\c ]/; checkEval([re.test("\\"), re.test("c"), re.test(" ")].join(), "true,true,true");
});

testCase(5, function () {
checkEval([/[\c1]/.test("\x11"), /[\c_]/.test("\x1f")].join(), "true,true");
});

testCase(6, function () {
var errs = []; for (var p of ["(a)\\2", "\\c "]) { try { new RegExp(p, "u") } catch (e) { errs.push(e.constructor.name) } } checkEval(errs.join(), "SyntaxError,SyntaxError");
});

;__ce.end(undefined);

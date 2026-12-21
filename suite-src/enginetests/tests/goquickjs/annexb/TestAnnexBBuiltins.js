/*---
description: go-quickjs TestAnnexBBuiltins
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var re = /[a-\s]/; checkEval([re.test("a"), re.test("-"), re.test(" "), re.test("b")].join(), "true,true,true,false");
});

testCase(1, function () {
checkEval(JSON.stringify(["abc".substr(1, Infinity), "abc".substr(-Infinity, 2), "abc".substr(1, -Infinity)]), "[\"bc\",\"ab\",\"\"]");
});

testCase(2, function () {
var d = new Date(2000, 0, 1), e = new Date(2000, 0, 1); d.setYear(99.7); e.setYear(-0.5); checkEval([d.getFullYear(), e.getFullYear()].join(), "1999,1900");
});

testCase(3, function () {
checkEval(Date.prototype.toGMTString === Date.prototype.toUTCString, "true");
});

;__ce.end(undefined);

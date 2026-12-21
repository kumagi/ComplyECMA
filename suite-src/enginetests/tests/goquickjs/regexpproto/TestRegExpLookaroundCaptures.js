/*---
description: go-quickjs TestRegExpLookaroundCaptures
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify(/(?=(abc))a/.exec("abc")), "[\"a\",\"abc\"]");
});

testCase(1, function () {
checkEval(JSON.stringify(/(?=(abc))?a/.exec("abc")), "[\"a\",null]");
});

testCase(2, function () {
checkEval(JSON.stringify(/(?!(x))a/.exec("a")), "[\"a\",null]");
});

testCase(3, function () {
checkEval(JSON.stringify("abcdef".match(/(?<!(^|[ab]))\w{2}/)), "[\"de\",null]");
});

testCase(4, function () {
checkEval(JSON.stringify(/(a)(?=(b))c?/.exec("ab")), "[\"a\",\"a\",\"b\"]");
});

testCase(5, function () {
checkEval(JSON.stringify(/(?:(?=(a))a|b)*$/.exec("ab")), "[\"ab\",null]");
});

testCase(6, function () {
checkEval(JSON.stringify(/(a)?b/.exec("b")), "[\"b\",null]");
});

testCase(7, function () {
checkEval(JSON.stringify(/(a)?b/.exec("ab")), "[\"ab\",\"a\"]");
});

testCase(8, function () {
checkEval(JSON.stringify(/(z)((a+)?(b+)?(c))*/.exec("zaacbbbcac")), "[\"zaacbbbcac\",\"z\",\"ac\",\"a\",null,\"c\"]");
});

testCase(9, function () {
checkEval(JSON.stringify("aabb".match(/(a)*(b)*/)), "[\"aabb\",\"a\",\"b\"]");
});

;__ce.end(undefined);

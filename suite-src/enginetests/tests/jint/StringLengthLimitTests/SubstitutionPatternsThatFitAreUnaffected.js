/*---
description: jint StringLengthLimitTests::SubstitutionPatternsThatFitAreUnaffected
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abcabc'.replace(/b/g, "[$`|$&|$']"), "a[a|b|cabc]ca[abca|b|c]c");
});

testCase(1, function () {
checkEval('abc'.replace(/(a)(b)(c)/, '$3$2$1$12$0$'), "cbaa2$0$");
});

testCase(2, function () {
checkEval('John Smith'.replace(/(?<first>\w+) (?<last>\w+)/, '$<last>, $<first>'), "Smith, John");
});

testCase(3, function () {
checkEval('abc'.replace(/b/, '$<x>'), "a$<x>c");
});

testCase(4, function () {
checkEval('abc'.replace('b', '$<x>'), "a$<x>c");
});

testCase(5, function () {
checkEval('abc'.replace(/(b)/, '$<a$&b>'), "a$<abb>c");
});

testCase(6, function () {
checkEval('John'.replace(/(?<n>\w+)/, '$<a$&b>'), "");
});

testCase(7, function () {
checkEval('aaa'.replaceAll('a', '$&$&'), "aaaaaa");
});

testCase(8, function () {
checkEval('abc'.replace('b', '$$'), "a$c");
});

testCase(9, function () {
checkEval('xyz'.replace('y', "$`-$'-$&"), "xx-z-yz");
});

;__ce.end(undefined);

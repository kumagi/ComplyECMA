/*---
description: njs unit::very_long_test_under_MSAN_12
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('ABC'.replace(/((A)B)/g, '($1|$&|$2)'), "(AB|AB|A)C");
});

testCase(1, function () {
checkEval('ABC'.replaceAll(/((A)B)/g, '($1|$&|$2)'), "(AB|AB|A)C");
});

testCase(2, function () {
checkEval('abc'.replace(/b/g, '$0'), "a$0c");
});

testCase(3, function () {
checkEval('abc'.replaceAll(/b/g, '$0'), "a$0c");
});

testCase(4, function () {
checkEval('abc'.replace(/^/g, '|$&|'), "||abc");
});

testCase(5, function () {
checkEval('abc'.replaceAll(/^/g, '|$&|'), "||abc");
});

testCase(6, function () {
checkEval(('α'.repeat(30) + 'aa').replace(/a/g, '#'), "αααααααααααααααααααααααααααααα##");
});

testCase(7, function () {
checkEval(('α'.repeat(30) + 'aa').replaceAll(/a/g, '#'), "αααααααααααααααααααααααααααααα##");
});

testCase(8, function () {
var uri ='/u/v1/Aa/bB?type=m3u8&mt=42';checkEval(uri.replace(/^\/u\/v1\/[^/]*\/([^?]*)\?.*(mt=[^&]*).*$/, '$1|$2'), "bB|mt=42");
});

testCase(9, function () {
var uri ='/u/v1/Aa/bB?type=m3u8&mt=42 /u/v1/Aa/bB?type=m3u8&mt=43';checkEval(uri.replaceAll(/^\/u\/v1\/[^/]*\/([^?]*)\?.*(mt=[^&]*).*$/g, '$1|$2'), "bB|mt=43");
});

testCase(10, function () {
checkEval('ABC'.replace(/B/, '$<g>'), "A$<g>C");
});

testCase(11, function () {
checkEval('ABBC'.replaceAll(/B/g, '$<g>'), "A$<g>$<g>C");
});

testCase(12, function () {
checkEval('ABC'.replace(/(?<b>B)/, '|$<b>|@$<a>@'), "A|B|@@C");
});

testCase(13, function () {
checkEval('ABBC'.replaceAll(/(?<b>B)/g, '|$<b>|@$<a>@'), "A|B|@@|B|@@C");
});

testCase(14, function () {
checkEval('ABC'.replace(/(?<b>B)/, '|$<BB|'), "A|$<BB|C");
});

;__ce.end(undefined);

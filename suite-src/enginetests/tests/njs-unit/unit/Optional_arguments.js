/*---
description: njs unit::Optional_arguments
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify(undefined, undefined, 1), "undefined");
});

testCase(1, function () {
checkEval(JSON.stringify([{a:1,b:{c:2}},1], undefined, 0), "[{\"a\":1,\"b\":{\"c\":2}},1]");
});

testCase(2, function () {
checkEval(JSON.stringify([{a:1,b:{c:2}},1], undefined, 1), "[\n {\n  \"a\": 1,\n  \"b\": {\n   \"c\": 2\n  }\n },\n 1\n]");
});

testCase(3, function () {
checkEval(JSON.stringify([{a:1,b:{c:2}},1], undefined, ' '), "[\n {\n  \"a\": 1,\n  \"b\": {\n   \"c\": 2\n  }\n },\n 1\n]");
});

testCase(4, function () {
checkEval(JSON.stringify([{a:1,b:{c:2}},1], undefined, '#'), "[\n#{\n##\"a\": 1,\n##\"b\": {\n###\"c\": 2\n##}\n#},\n#1\n]");
});

testCase(5, function () {
checkEval(JSON.stringify([1], null, 'AAAAABBBBBC'), "[\nAAAAABBBBB1\n]");
});

testCase(6, function () {
var s = new String('A'); s.toString = () => 'AAAAABBBBBC';checkEval(JSON.stringify([1], null, s), "[\nAAAAABBBBB1\n]");
});

testCase(7, function () {
checkEval(JSON.stringify([1], null, '!βββββ').length, "11");
});

testCase(8, function () {
checkEval(JSON.stringify([1], null, 'ABC') === JSON.stringify([1], null, new String('ABC')), "true");
});

testCase(9, function () {
checkEval(JSON.stringify([1], null, '!!βββββββββββββββββ').length, "15");
});

testCase(10, function () {
checkEval(JSON.stringify([1], null, 11), "[\n          1\n]");
});

testCase(11, function () {
checkEval(JSON.stringify([1], null, 5) === JSON.stringify([1], null, 5.9), "true");
});

testCase(12, function () {
checkEval(JSON.stringify([1], null, 5) === JSON.stringify([1], null, new Number(5)), "true");
});

testCase(13, function () {
var s = new Number(23); s.valueOf = () => 5;checkEval(JSON.stringify([1], null, s), "[\n     1\n]");
});

testCase(14, function () {
checkEval(JSON.stringify([{a:1,b:{c:2}},1], undefined, -1), "[{\"a\":1,\"b\":{\"c\":2}},1]");
});

;__ce.end(undefined);

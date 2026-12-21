/*---
description: go-quickjs TestJSONParseStrings
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.parse('"plain"'), "plain");
});

testCase(1, function () {
checkEval(JSON.parse('""'), "");
});

testCase(2, function () {
checkEval(JSON.parse('"a\\"b"'), "a\"b");
});

testCase(3, function () {
checkEval(JSON.parse('"pre\\tpost"'), "pre\tpost");
});

testCase(4, function () {
checkEval(JSON.parse('"\\u0041\\u0042"'), "AB");
});

testCase(5, function () {
checkEval(JSON.parse('"tail\\\\"'), "tail\\");
});

testCase(6, function () {
checkEval(JSON.parse('"é→"'), "é→");
});

testCase(7, function () {
checkEval(JSON.parse('"é\\u00e9"'), "éé");
});

testCase(8, function () {
checkEval(Object.keys(JSON.parse('{"a\\tb":1}')).join(), "a\tb");
});

testCase(9, function () {
checkEval(JSON.parse('{"x":"y"}').x, "y");
});

testCase(10, function () {
checkEval(JSON.parse('[ "a" , "b" ]').join("-"), "a-b");
});

testCase(11, function () {
checkEval(String(JSON.parse('[1,[2,[3,[4]]]]')), "1,2,3,4");
});

testCase(12, function () {
checkEval(JSON.parse('[[],[[]]]').length, "2");
});

testCase(13, function () {
checkEval((0, eval)("try { JSON.parse('\"unterminated') } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(14, function () {
checkEval((0, eval)("try { JSON.parse('\"a\\tb\"') } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(15, function () {
checkEval((0, eval)("try { JSON.parse('\"a\\\\qb\"') } catch (e) { e.constructor.name }"), "SyntaxError");
});

;__ce.end(undefined);

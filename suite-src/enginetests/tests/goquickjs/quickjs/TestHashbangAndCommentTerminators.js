/*---
description: go-quickjs TestHashbangAndCommentTerminators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(eval('#!/usr/bin/env node\n1')), "1");
});

testCase(1, function () {
checkEval(String(eval('#!only')), "undefined");
});

testCase(2, function () {
checkEval((0, eval)("try { eval(' #!/x\\n1') } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(3, function () {
checkEval((0, eval)("try { eval('1\\n#!x') } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(4, function () {
checkEval(String(eval("''/*\r*/''")), "");
});

testCase(5, function () {
checkEval(String(eval("''/*\u2028*/''")), "");
});

testCase(6, function () {
checkEval(String(eval('1/*\n*/2')), "2");
});

testCase(7, function () {
checkEval(String(eval('var a = 1/*\n*/+2; a')), "3");
});

;__ce.end(undefined);

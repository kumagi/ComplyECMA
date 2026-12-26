/*---
description: njs unit::very_long_test_under_MSAN_21
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abc'.split('abc'), ",");
});

testCase(1, function () {
checkEval('a bc def'.split(' '), "a,bc,def");
});

testCase(2, function () {
checkEval('a bc  def'.split(' '), "a,bc,,def");
});

testCase(3, function () {
checkEval('a bc  def'.split(' ', 3), "a,bc,");
});

testCase(4, function () {
checkEval('ab'.split('123'), "ab");
});

testCase(5, function () {
checkEval(''.split(/0/).length, "1");
});

testCase(6, function () {
checkEval('abc'.split(/(?:)/), "a,b,c");
});

testCase(7, function () {
checkEval('a bc def'.split(/ /), "a,bc,def");
});

testCase(8, function () {
checkEval('a bc  def'.split(/ /), "a,bc,,def");
});

testCase(9, function () {
checkEval('abc'.split(/abc/), ",");
});

testCase(10, function () {
checkEval(('α'.repeat(32)).split(/./).length, "33");
});

testCase(11, function () {
checkEval('AbcDefGhi'.split(/([A-Z][a-z]+)/), ",Abc,,Def,,Ghi,");
});

testCase(12, function () {
checkEval('myCamelCaseString'.split(/(?=[A-Z])/), "my,Camel,Case,String");
});

testCase(13, function () {
var r = ' a'.split(/|()/); checkEval(r+'|'+typeof r[0]+':'+typeof r[1]+':'+typeof r[2], " ,,a|string:undefined:string");
});

testCase(14, function () {
checkEval('мояВерблюжьяСтрока'.split(/(?=[А-Я])/), "моя,Верблюжья,Строка");
});

;__ce.end(undefined);

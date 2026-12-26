/*---
description: njs unit::StringIteratorPrototype_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = 1; checkEval(`o = \`${o}\``, "o = `1`");
});

testCase(1, function () {
checkThrows("SyntaxError", "`\\unicode`");
});

testCase(2, function () {
var a = 5; var b = 10;checkEval(`Fifteen is ${a + b} and 
not ${2 * a + b}.`, "Fifteen is 15 and \nnot 20.");
});

testCase(3, function () {
var s = `1undefined`; checkEval(s, "1undefined");
});

testCase(4, function () {
var s = '0'; checkEval(s = `x${s += '1'}`, "x01");
});

testCase(6, function () {
function isLargeScreen() { return false; }var item = { isCollapsed: true };checkEval(`header ${ isLargeScreen() ? '' : `icon-${item.isCollapsed ? 'expander' : 'collapser'}` }`, "header icon-expander");
});

testCase(7, function () {
function foo(strings, person, age) { return `${strings[0]}${strings[1]}${person}${age}` };var person = 'Mike'; var age = 21;checkEval(foo`That ${person} is a ${age}`, "That  is a Mike21");
});

testCase(8, function () {
checkEval(`
`.length, "1");
});

;__ce.end(undefined);

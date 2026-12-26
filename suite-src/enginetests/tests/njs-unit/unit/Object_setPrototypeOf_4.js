/*---
description: njs unit::Object_setPrototypeOf_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Object.getOwnPropertyDescriptor(new String('αβγδ'), '1').value, "β");
});

testCase(1, function () {
var s = new String('αβγδ'); s.a = 1;checkEval(Object.getOwnPropertyDescriptor(s, 'a').value, "1");
});

testCase(2, function () {
checkEval(JSON.stringify(Object.getOwnPropertyDescriptor('αβγδ', '2')), "{\"value\":\"γ\",\"writable\":false,\"enumerable\":true,\"configurable\":false}");
});

testCase(3, function () {
checkEval(JSON.stringify(Object.getOwnPropertyDescriptor(new String('abc'), 'length')), "{\"value\":3,\"writable\":false,\"enumerable\":false,\"configurable\":false}");
});

testCase(4, function () {
checkEval(Object.getOwnPropertyDescriptor(1, '0'), "undefined");
});

testCase(5, function () {
checkEval([1, true, Symbol('a')].map(v => Object.getOwnPropertyDescriptor(v, 'toString')).every(v => v === undefined), "true");
});

testCase(6, function () {
Number.prototype.a = 1; checkEval(1..propertyIsEnumerable('a'), "false");
});

testCase(7, function () {
checkEval('αβγδ'.propertyIsEnumerable('0'), "true");
});

testCase(8, function () {
checkEval(({a:1}).propertyIsEnumerable({toString:function () {return 'a';}}), "true");
});

testCase(9, function () {
checkEval('αβγδ'.propertyIsEnumerable('a'), "false");
});

testCase(10, function () {
checkEval('αβγδ'.propertyIsEnumerable('length'), "false");
});

testCase(11, function () {
var min = Object.getOwnPropertyDescriptor(Math, 'min').value;checkEval([min(1,2), min(2,1), min(-1,1)], "1,1,-1");
});

testCase(12, function () {
checkThrows("TypeError", function () {
Object.getOwnPropertyDescriptor()
});
});

testCase(13, function () {
checkThrows("TypeError", function () {
Object.getOwnPropertyDescriptor(undefined)
});
});

testCase(14, function () {
var o = {}; o[void 0] = 'a'; checkEval(Object.getOwnPropertyDescriptor(o).value, "a");
});

;__ce.end(undefined);

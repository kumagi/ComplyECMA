/*---
description: njs unit::Symbol_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Symbol.for({toString: () => 'desc'}).description, "desc");
});

testCase(1, function () {
checkEval(Symbol.for().toString(), "Symbol(undefined)");
});

testCase(2, function () {
checkEval(Symbol.for('desc') === Symbol.for('desc'), "true");
});

testCase(3, function () {
checkEval(Symbol.keyFor(Symbol()), "undefined");
});

testCase(4, function () {
checkEval(Symbol.keyFor(Symbol('desc')), "undefined");
});

testCase(5, function () {
checkThrows("TypeError", function () {
Symbol.keyFor(1)
});
});

testCase(6, function () {
checkEval(Symbol.keyFor(Symbol.for('desc')), "desc");
});

testCase(7, function () {
checkEval([ 'asyncIterator',  'hasInstance',  'isConcatSpreadable',  'iterator',  'match',  'matchAll',  'replace',  'search',  'species',  'split',  'toPrimitive',  'toStringTag',  'unscopables' ].every(v => Symbol.keyFor(Symbol[v]) === undefined), "true");
});

testCase(8, function () {
checkThrows("TypeError", function () {
typeof Symbol.prototype.description
});
});

testCase(10, function () {
checkEval(typeof Symbol().description, "undefined");
});

testCase(11, function () {
checkEval(Symbol('desc').description, "desc");
});

testCase(12, function () {
checkEval(Symbol.iterator.description, "Symbol.iterator");
});

testCase(13, function () {
var o = {}; o[Symbol.isConcatSpreadable] = true; checkEval(o[Symbol.isConcatSpreadable], "true");
});

testCase(14, function () {
var o = {[Symbol.isConcatSpreadable]:true}; checkEval(o[Symbol.isConcatSpreadable], "true");
});

;__ce.end(undefined);

/*---
description: njs unit::Top_level_constructors_8
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function func() {this[8] = 1; return new Int8Array(func)}checkEval(JSON.parse('[1]', func), "");
});

testCase(1, function () {
checkEval(JSON.parse(JSON.stringify([Array(2**16)]), v => v), "");
});

testCase(2, function () {
var order = []; function reviver(k, v) { order.push(k); };JSON.parse('{"p1":0,"p2":0,"p1":0,"2":0,"1":0}', reviver);checkEval(order, "1,2,p1,p2,");
});

testCase(3, function () {
function reviver(k, v) {    if (k == '0') Object.defineProperty(this, '1', {configurable: false});    if (k == '1') return;    return v; };checkEval(JSON.parse('[1, 2]', reviver), "1,2");
});

;__ce.end(undefined);

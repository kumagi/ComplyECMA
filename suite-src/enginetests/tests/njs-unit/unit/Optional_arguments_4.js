/*---
description: njs unit::Optional_arguments_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify(JSON.parse('{"a":1,"b":2}',           function(k, v) {delete this['b']; return v;})), "{\"a\":1}");
});

testCase(1, function () {
var keys = []; var o = JSON.stringify([[1,2],{a:3}, 4],   function(k, v) {keys.push(k); return v;});checkEval(keys, ",0,0,1,1,a,2");
});

testCase(2, function () {
checkEval(JSON.stringify({b:{a:1,c:[2]}}, ['a', undefined, 'b', {}, 'a']), "{\"b\":{\"a\":1}}");
});

testCase(3, function () {
checkEval(JSON.stringify({b:{a:1,c:[2]}}, [new String('a'), new String('b')]), "{\"b\":{\"a\":1}}");
});

testCase(4, function () {
checkEval(JSON.stringify({'1':1,'2':2,'3':3}, [1, new Number(2)]), "{\"1\":1,\"2\":2}");
});

testCase(5, function () {
var s = new String('str'); s.toString = () => 'xxx';checkEval(JSON.stringify({str:1,xxx:2}, [s]), "{\"xxx\":2}");
});

testCase(6, function () {
var n = new String(123); n.toString = () => '42';checkEval(JSON.stringify({123:1,42:2}, [n]), "{\"42\":2}");
});

testCase(7, function () {
var objs = []; var o = JSON.stringify({a:1},   function(k, v) {objs.push(this); return v});checkEval(JSON.stringify(objs), "[{\"\":{\"a\":1}},{\"a\":1}]");
});

testCase(9, function () {
checkThrows("TypeError", function () {
var a = []; a[0] = a; JSON.stringify(a)
});
});

testCase(10, function () {
checkThrows("TypeError", function () {
var a = {}; a.a = a; JSON.stringify(a)
});
});

testCase(11, function () {
var array = [1,2,3];array[1] = {get value() {    Object.defineProperty(array, '2', {get: () => 10}) }};checkEval(JSON.stringify(array), "[1,{},10]");
});

testCase(12, function () {
var array = [1];array[1] = {get value() {array[10] = 10}}; checkEval(JSON.stringify(array), "[1,{}]");
});

;__ce.end(undefined);

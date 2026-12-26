/*---
description: njs unit::Object_create_7
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = Object.defineProperties({}, {a:{value:1}}); checkEval(o.a, "1");
});

testCase(1, function () {
var o = Object.defineProperties({}, {a:{enumerable:true}, b:{enumerable:true}});checkEval(Object.keys(o), "a,b");
});

testCase(2, function () {
var desc = Object.defineProperty({b:{value:1, enumerable:true}}, 'a', {});var o = Object.defineProperties({}, desc);checkEval(Object.keys(o), "b");
});

testCase(3, function () {
var o = Object.defineProperties({}, { get x() { return { value: 1 }; } });checkEval(Object.getOwnPropertyDescriptor(o, 'x').value, "1");
});

testCase(4, function () {
checkThrows("TypeError", function () {
Object.defineProperties({}, { get x() { return  1; } })
});
});

testCase(5, function () {
var obj = {}; var desc = {value:NaN}; Object.defineProperty(obj, 'foo', desc); checkEval(Object.defineProperties(obj, { foo: desc } ).foo, "NaN");
});

testCase(7, function () {
checkThrows("TypeError", function () {
var obj = {}; var desc = {value:-0}; Object.defineProperty(obj, 'foo', {value:0}); Object.defineProperties(obj, { foo: desc } ).foo
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
var obj = {}; var desc = {value:0}; Object.defineProperty(obj, 'foo', {value:-0}); Object.defineProperties(obj, { foo: desc } ).foo
});
});

testCase(9, function () {
var o = {a:1}; delete o.a;Object.defineProperty(o, 'a', { value: 1 }); checkEval(o.a, "1");
});

testCase(11, function () {
var o = {a:1}; delete o.a;Object.defineProperty(o, 'a', { value: 1, writable:1 }); o.a = 2; checkEval(o.a, "2");
});

testCase(12, function () {
var o = {};Object.defineProperty(o, new String('a'), { value: 1}); checkEval(o.a, "1");
});

testCase(13, function () {
var o = {};Object.defineProperty(o, {toString:function(){return 'a'}}, { value: 1}); checkEval(o.a, "1");
});

testCase(14, function () {
var a = [1, 2];Object.defineProperty(a, '1', {value: 5}); checkEval(a[1], "5");
});

;__ce.end(undefined);

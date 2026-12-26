/*---
description: njs unit::Object_create_8
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [1, 2];Object.defineProperty(a, 'length', {}); checkEval(a, "1,2");
});

testCase(1, function () {
var a = [1, 2];Object.defineProperty(a, 'length', {value: 1}); checkEval(a, "1");
});

testCase(2, function () {
var a = [1, 2];Object.defineProperty(a, 'length', {value: 5}); checkEval(a, "1,2,,,");
});

testCase(3, function () {
var o = Object.defineProperties({a:1}, {}); checkEval(o.a, "1");
});

testCase(4, function () {
var arr = [0, 1]; Object.defineProperty(arr, 'length', {value:3}); checkEval(arr.length, "3");
});

testCase(5, function () {
Object.defineProperty(Array.prototype, 'toString', { get: function() {return () => 1}});checkEval('a' + [], "a1");
});

testCase(6, function () {
Object.defineProperty(Array.prototype, 'toJSON', { get: function() {return () => 1}});checkEval(JSON.stringify([]), "1");
});

testCase(7, function () {
Object.defineProperty(Array.prototype, 'join', { get: function() {return () => 1}});checkEval(([]).toString(), "1");
});

testCase(8, function () {
var o = {}, desc = {};Object.defineProperty(desc, 'get', { get() { return () => 1 } });Object.defineProperty(o, 'a', desc); checkEval(o.a, "1");
});

testCase(9, function () {
Object.defineProperty(Error.prototype, 'message', { get() {return 'm'}});Object.defineProperty(Error.prototype, 'name', { get() {return 'n'}});checkEval(Error(), "n: m");
});

testCase(10, function () {
var o = {}, desc = {};Object.defineProperty(desc, 'value', { get() { return 'x'}});Object.defineProperty(o, 'a', desc); checkEval(o.a, "x");
});

testCase(11, function () {
var o = {}, desc = {};Object.defineProperty(desc, 'value', { get() { return 'x'}});Object.defineProperty(desc, 'enumerable', { get() { return !NaN}});Object.defineProperty(desc, 'writable', { get() { return 'x'}});Object.defineProperty(desc, 'configurable', { get() { return 1}});Object.defineProperty(o, 'a', desc);var d = Object.getOwnPropertyDescriptor(o, 'a');checkEval(d.enumerable && d.writable && d.configurable, "true");
});

testCase(12, function () {
var a = [1], n = 0;Object.defineProperty(a, 0, {  get get() { n++; a.unshift(0); return function() {}; }});checkEval(n, "1");
});

testCase(13, function () {
var a = [1], n = 0;Object.defineProperty(a, 'length', {  get writable() { n++; return false; }});checkEval(n, "1");
});

testCase(14, function () {
checkThrows("TypeError", function () {
Object.defineProperties()
});
});

;__ce.end(undefined);

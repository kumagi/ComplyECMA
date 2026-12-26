/*---
description: njs unit::very_long_test_under_MSAN_14
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
var O = RegExp.prototype.exec;function mangled(s) { var r = O.call(this, s);                      Object.defineProperty(r, '0', {enumerable:false});                       return r; };RegExp.prototype.exec = mangled;'ABC'.replaceAll(/(B)/g, (m, p1, off, s) => `@${m}|${p1}|${off}|${s}@`)
});
});

testCase(1, function () {
var O = RegExp.prototype.exec;function mangled(s) { var r = O.call(this, s);                      Object.defineProperty(r, 'groups', {value: {g:1}});                       return r; };RegExp.prototype.exec = mangled;checkEval('ABC'.replace(/(B)/, '$<g>'), "A1C");
});

testCase(2, function () {
checkThrows("TypeError", function () {
var O = RegExp.prototype.exec;function mangled(s) { var r = O.call(this, s);                      Object.defineProperty(r, 'groups', {value: {g:1}});                       return r; };RegExp.prototype.exec = mangled;'ABC'.replaceAll(/(B)/g, '$<g>')
});
});

testCase(4, function () {
checkThrows("TypeError", function () {
var O = RegExp.prototype.exec;function mangled(s) { var r = O.call(this, s);                      Object.defineProperty(r, 'groups', {value: {get g() {throw 'OOps'}}});                       return r; };RegExp.prototype.exec = mangled;'ABC'.replaceAll(/(B)/g, '$<g>')
});
});

testCase(5, function () {
var name = /a/g[Symbol.replace].name; checkEval([name, typeof name], "[Symbol.replace],string");
});

testCase(6, function () {
checkThrows("TypeError", function () {
RegExp.prototype[Symbol.replace].call()
});
});

testCase(7, function () {
checkThrows("TypeError", function () {
RegExp.prototype[Symbol.replace].call(1)
});
});

testCase(8, function () {
checkEval(RegExp.prototype[Symbol.replace].call(/b/, 'abc','B'), "aBc");
});

testCase(9, function () {
var m; var r = /./; r.exec = function() { return []; };r[Symbol.replace]('foo', function() {m = arguments[0]}); checkEval([m, typeof m], "undefined,string");
});

testCase(10, function () {
var a = [];a[2] = '';var re = /any_regexp/;re.exec = function () {    return a;};checkEval('any_string'.replace(re), "undefinedg");
});

testCase(11, function () {
var cnt = 0;var a = [];a[2] = '';var re = /any_regexp/g;re.exec = function () {    if (cnt++ > 1) return null;    return a;};checkEval('any_string'.replace(re), "undefinedg");
});

testCase(12, function () {
var cnt = 0;var a = [];a[2] = '';var re = /any_regexp/g;re.exec = function () {    if (cnt++ > 1) return null;    return a;};checkEval('any_string'.replaceAll(re), "undefinedg");
});

testCase(13, function () {
var a = [];a[2] = {toString() {a[2**20] = 1; return 'X';}}; a[4] = 'Y';a[99] = 'Z';a[100] = '*';a[200] = '!';var re = /b/;re.exec = () => a;checkEval('abc'.replace(re, '@$1|$2|$3|$4|$99|$100|@'), "@|X||Y|Z|0|@");
});

testCase(14, function () {
var cnt = 0;var a = [];a[2] = {toString() {a[2**20] = 1; return 'X';}}; a[4] = 'Y';a[99] = 'Z';a[100] = '*';a[200] = '!';var re = /b/g;re.exec = () => {if (cnt++ > 1) return null; return a};checkEval('abc'.replace(re, '@$1|$2|$3|$4|$99|$100|@'), "@|X||Y|Z|0|@");
});

;__ce.end(undefined);

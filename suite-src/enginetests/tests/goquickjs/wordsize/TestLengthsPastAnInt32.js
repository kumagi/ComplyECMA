/*---
description: go-quickjs TestLengthsPastAnInt32
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = []; a[2**31+5] = 1; checkEval(a.length, "2147483654");
});

testCase(1, function () {
var q = /(?:)/g; q.lastIndex = 2**32 + 1; q[Symbol.replace]("aaa", ""); checkEval(q.lastIndex, "0");
});

testCase(2, function () {
var o = {9007199254740989: 1, 9007199254740990: 2, length: 2**53+20}; checkEval(Array.prototype.toSpliced.call(o, 0, 2**53-3).join(), "1,2");
});

testCase(3, function () {
checkEval((0, eval)("try { Array.prototype.splice.call({length: 2**32+3, get 1() { throw \"stop\" }}, 1, 2**32) } catch (e) { e === \"stop\" ? \"stopped\" : e.name }"), "RangeError");
});

testCase(4, function () {
checkEval((0, eval)("try { new Uint8Array(new ArrayBuffer(8), 2**32) } catch (e) { e.name }"), "RangeError");
});

testCase(5, function () {
var o = {length: 2**32+2}; Array.prototype.fill.call(o, 1, 2**32, 2**32+1); checkEval(o[2**32], "1");
});

testCase(6, function () {
var p = {length: 2**31+2}; Array.prototype.splice.call(p, 2**31, 1); checkEval(p.length, "2147483649");
});

testCase(7, function () {
checkEval((0, eval)("try { Array.prototype.sort.call({length: 2**31, get 0() { throw \"stop\" }}) } catch (e) { ((e) => e === \"stop\" ? \"stopped\" : e.name + \": \" + e.message)(e) }"), "stopped");
});

testCase(8, function () {
checkEval([1,2,3][2**31], "undefined");
});

testCase(9, function () {
var b = []; b.length = 2**31; checkEval(b.length, "2147483648");
});

testCase(10, function () {
var n, s = []; s.constructor = {[Symbol.species]: function (k) { n = k; throw "stop" }};
		 try { Array.prototype.splice.call(new Proxy(s, {get: (t, k) => k === "length" ? 2**53+2 : t[k]}), 0, 2**53+4) } catch (e) {} checkEval(n, "9007199254740991");
});

testCase(11, function () {
checkEval((0, eval)("try { new Uint8Array(8).set([1], 2**32) } catch (e) { e.name }"), "RangeError");
});

testCase(12, function () {
checkEval((0, eval)("try { String.raw({raw: {length: 2**31, get 0() { throw \"stop\" }}}) } catch (e) { ((e) => e === \"stop\" ? \"stopped\" : e.name + \": \" + e.message)(e) }"), "stopped");
});

testCase(13, function () {
checkEval(JSON.stringify("a,b".split(",", 2**32-1)), "[\"a\",\"b\"]");
});

testCase(14, function () {
var r = /a/g; r.lastIndex = 2**32 + 1; r.exec("aaa"); checkEval(r.lastIndex, "0");
});

;__ce.end(undefined);

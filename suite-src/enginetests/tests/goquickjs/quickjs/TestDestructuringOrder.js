/*---
description: go-quickjs TestDestructuringOrder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = [];
		  function src() { log.push("source"); return {get p() { log.push("get") }} }
		  function tgt() { log.push("target"); return {set q(v) { log.push("set") }} }
		  function sk() { log.push("source-key");
		    return {toString: function () { log.push("source-key-tostring"); return "p" }} }
		  function tk() { log.push("target-key");
		    return {toString: function () { log.push("target-key-tostring"); return "q" }} }
		  ({[sk()]: tgt()[tk()]} = src());
		  checkEval(log.join(","), "source,source-key,source-key-tostring,target,target-key,get,target-key-tostring,set");
});

testCase(1, function () {
var n = 0, rc = 0, r;
		  var it = {next: function () { n += 1; return {done: n > 10, value: n} },
		            "return": function () { rc += 1; throw new Error("ret") }};
		  var iterable = {}; iterable[Symbol.iterator] = function () { return it };
		  try { var [a] = iterable } catch (e) { r = e.message }
		  checkEval([r, n, rc].join(","), "ret,1,1");
});

testCase(2, function () {
checkEval((0, eval)("var it = {next: function () { return {done: false, value: 1} },\n\t\t            \"return\": function () { return null }};\n\t\t  var iterable = {}; iterable[Symbol.iterator] = function () { return it };\n\t\t  try { var [a] = iterable } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
var rc = 0;
		  var it = {next: function () { return {done: true} },
		            "return": function () { rc += 1 }};
		  var iterable = {}; iterable[Symbol.iterator] = function () { return it };
		  var [a] = iterable; checkEval(String(rc), "0");
});

testCase(4, function () {
var rc = 0;
		  var it = {next: function () { return {done: false} },
		            "return": function () { rc += 1; throw new Error("ret") }};
		  var iterable = {}; iterable[Symbol.iterator] = function () { return it };
		  var r;
		  try { var [a = (function () { throw new RangeError("boom") })()] = iterable }
		  catch (e) { r = e.constructor.name }
		  checkEval(r + "," + rc, "RangeError,1");
});

testCase(5, function () {
var [a, b] = [1, 2]; checkEval(a + "," + b, "1,2");
});

testCase(6, function () {
var [a, ...r] = [1, 2, 3]; checkEval(a + "|" + r.join(","), "1|2,3");
});

testCase(7, function () {
var [, b] = [1, 2]; checkEval(String(b), "2");
});

testCase(8, function () {
var [a = 5] = []; checkEval(String(a), "5");
});

testCase(9, function () {
var [a, [b, c]] = [1, [2, 3]]; checkEval([a, b, c].join(","), "1,2,3");
});

testCase(10, function () {
var s = new Set([1, 2]); var [x, y] = s; checkEval(x + "," + y, "1,2");
});

testCase(11, function () {
var o = {}; [o.x] = [3]; checkEval(String(o.x), "3");
});

testCase(12, function () {
var {a, ...r} = {a: 1, b: 2}; checkEval(a + "|" + JSON.stringify(r), "1|{\"b\":2}");
});

testCase(13, function () {
var k = "a"; var {[k]: v} = {a: 9}; checkEval(String(v), "9");
});

;__ce.end(undefined);

/*---
description: go-quickjs TestBuiltinIteratorSteps
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var m = new Map([[1, "a"], [2, "b"]]), s = new Set(["x", "y"]), r = []
		  for (var [k, v] of m) r.push(k + v)
		  for (var k of m.keys()) r.push(k)
		  for (var v of s) r.push(v)
		  r.push([...m.values()].join(""), Array.from(s.entries()).join("|"), new Set(m.keys()).size)
		  var [first, second] = s; r.push(first + second)
		  checkEval(r.join(), "1a,2b,1,2,x,y,ab,x,x|y,y,2,xy");
});

testCase(1, function () {
var MapIter = Object.getPrototypeOf(new Map().values()), next = MapIter.next, n = 0
		  MapIter.next = function () { n++; return next.call(this) }
		  var r = [...new Map([[1, 1], [2, 2]]).values()]
		  MapIter.next = next; r.push(n); checkEval(r.join(), "1,2,3");
});

testCase(2, function () {
function* g() { yield 1; yield 2 }
		  var it = g(), n = 0, next = it.next
		  it.next = function () { n++; return next.call(this) }
		  var r = []; for (var v of it) r.push(v)
		  r.push(n); checkEval(r.join(), "1,2,3");
});

testCase(3, function () {
var log = []
		  var inner = { [Symbol.iterator]() { return this }, i: 0,
		    next() { var i = this.i++; return { get done() { log.push("done" + i); return i == 2 }, get value() { log.push("value" + i); return i } } } }
		  function* g() { yield* inner }
		  for (var v of g()) log.push("got" + v)
		  checkEval(log.join(), "done0,done0,value0,got0,done1,done1,value1,got1,done2,value2");
});

testCase(6, function () {
function* g() { yield 1; throw new RangeError("stop") }
		  var r = []
		  try { for (var v of g()) r.push(v) } catch (e) { r.push(e.name) }
		  checkEval(r.join(), "1,RangeError");
});

testCase(7, function () {
var it = (function* () { yield 1; it.next() })(), r = []
		  try { for (var v of it) r.push(v) } catch (e) { r.push(e.name) }
		  checkEval(r.join(), "1,TypeError");
});

testCase(8, function () {
var log = [], o = { get length() { log.push("len"); return 2 }, get 0() { log.push("g0"); return "a" }, 1: "b" }
		  var r = []; for (var v of Array.prototype.values.call(o)) r.push(v)
		  checkEval(r.join() + " " + log.join(), "a,b len,g0,len,len");
});

testCase(9, function () {
var o = { length: 3, 0: 1, get 1() { throw new RangeError("g1") } }, r = []
		  try { for (var v of Array.prototype.values.call(o)) r.push(v) } catch (e) { r.push(e.name) }
		  checkEval(r.join(), "1,RangeError");
});

testCase(11, function () {
function g() { var r = []; for (var v of arguments) r.push(v); return r.join("") }
		  var a = ["x", "y"], r = [g(1, 2, 3)]
		  for (var e of a.entries()) r.push(e.join(":")); for (var k of a.keys()) r.push(k)
		  for (var t of new Int8Array([5, 6])) r.push(t)
		  r.push(Math.max(...new Uint8Array([3, 9, 4])), [...("ab")].join("+"))
		  checkEval(r.join(), "123,0:x,1:y,0,1,5,6,9,a+b");
});

testCase(12, function () {
var AI = Object.getPrototypeOf([][Symbol.iterator]()), next = AI.next, n = 0
		  AI.next = function () { n++; return next.call(this) }
		  function g() { return [...arguments].length } var len = g(1, 2)
		  AI.next = next; checkEval([len, n].join(), "2,3");
});

testCase(13, function () {
var b = new ArrayBuffer(8), t = new Uint8Array(b), r = []
		  try { for (var v of t) { r.push(v); if (r.length == 2) b.transfer() } } catch (e) { r.push(e.name) }
		  checkEval(r.join(), "0,0,TypeError");
});

testCase(14, function () {
var closed = 0
		  function* g() { try { yield 1; yield 2 } finally { closed++ } }
		  for (var v of g()) break
		  var [x] = g(); checkEval([closed, x].join(), "2,1");
});

;__ce.end(undefined);

/*---
description: go-quickjs TestCollectionConstructorUsesAdder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = []
		  class M extends Map { set(k, v) { log.push(k); return super.set(k, v) } }
		  var m = new M([[1, "a"], [2, "b"]])
		  checkEval(log.join() + "|" + m.get(2), "1,2|b");
});

testCase(1, function () {
var calls = []
		  class M extends Map { set() { calls.push(arguments) } }
		  new M([[1, "a"], [2, "b"]])
		  checkEval(calls.map(args => Array.from(args).join(":")).join(), "1:a,2:b");
});

testCase(2, function () {
var calls = []
		  class S extends Set { add(v) { calls.push(arguments); new Map([[v, v]]) } }
		  new S(["a", "b"])
		  checkEval(calls.map(args => args[0]).join(), "a,b");
});

testCase(3, function () {
var log = []
		  class S extends Set { add(v) { log.push(v); return super.add(v) } }
		  var s = new S([1, 2])
		  checkEval(log.join() + "|" + s.has(2), "1,2|true");
});

testCase(4, function () {
var s = new Set([1, -0, 0, NaN, NaN, "a", "a", 1n, 1n, 1]);
		  checkEval([...s].map(v => Object.is(v, -0) ? "-0" : String(v)).join() + "|" + s.size, "1,0,NaN,a,1|5");
});

testCase(5, function () {
var add = Set.prototype.add, log = []
		  Set.prototype.add = function (v) { log.push(v); return add.call(this, v) }
		  var s = new Set(["x", "y", "x"]); Set.prototype.add = add
		  checkEval(log.join() + "|" + s.size, "x,y,x|2");
});

testCase(6, function () {
var log = []
		  class W extends WeakMap { set(k, v) { log.push(v); return super.set(k, v) } }
		  var k1 = {}, k2 = {}
		  var w = new W([[k1, "a"], [k2, "b"]])
		  checkEval(log.join() + "|" + w.get(k2), "a,b|b");
});

testCase(7, function () {
var log = []
		  class W extends WeakSet { add(v) { log.push(1); return super.add(v) } }
		  var w = new W([{}, {}])
		  checkEval(log.join(), "1,1");
});

testCase(8, function () {
checkEval((0, eval)("class M extends Map { get set() { return 1 } }\n\t\t  try { new M([]) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(9, function () {
checkEval((0, eval)("class S extends Set { get add() { throw new RangeError() } }\n\t\t  try { new S([]) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(10, function () {
class M extends Map { get set() { throw new RangeError() } }
		  checkEval(String(new M() instanceof M), "true");
});

testCase(11, function () {
checkEval((0, eval)("var w = new WeakMap()\n\t\t  try { w.set(Symbol.for(\"x\"), 1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(12, function () {
checkEval((0, eval)("var w = new WeakSet()\n\t\t  try { w.add(Symbol.for(\"x\")) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(13, function () {
var w = new WeakSet(); var s = Symbol("x"); w.add(s); checkEval(String(w.has(s)), "true");
});

;__ce.end(undefined);

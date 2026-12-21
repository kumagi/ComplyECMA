/*---
description: go-quickjs TestPropertyCachesOtherClasses
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function get(o) { return o.get }
		  var w = new WeakMap(), orig = WeakMap.prototype.get, r = []
		  for (var i = 0; i < 3; i++) r.push(get(w) === orig)
		  w.get = "own"; r.push(get(w))
		  delete w.get; r.push(get(w) === orig)
		  WeakMap.prototype.get = "replaced"; r.push(get(w))
		  WeakMap.prototype.get = orig; checkEval(r.join(), "true,true,true,own,true,replaced");
});

testCase(1, function () {
var dv = new DataView(new ArrayBuffer(4)), r = []
		  function read() { return dv.getUint8(0) }
		  for (var i = 0; i < 3; i++) r.push(read())
		  Object.defineProperty(DataView.prototype, "getUint8", {value: function () { return "patched" }, configurable: true, writable: true})
		  r.push(read()); checkEval(r.join(), "0,0,0,patched");
});

testCase(2, function () {
var MapIter = Object.getPrototypeOf(new Map().keys()), next = MapIter.next, r = []
		  function step(it) { return it.next().value }
		  var m = new Map([[1, 1], [2, 2]])
		  r.push(step(m.keys()), step(m.keys()))
		  MapIter.next = function () { return {value: "patched"} }; r.push(step(m.keys()))
		  MapIter.extra = 1; r.push(step(m.keys()))
		  MapIter.next = next; delete MapIter.extra; r.push(step(m.keys()))
		  var it = m.values(); it.next = function () { return {value: "own"} }; r.push(step(it))
		  checkEval(r.join(), "1,1,patched,patched,1,own");
});

testCase(3, function () {
function* g() { yield 1; yield 2 }
		  var GenProto = Object.getPrototypeOf(g()), r = []
		  function step(it) { return it.next().value }
		  var it = g(); r.push(step(it), step(it))
		  var next = Object.getPrototypeOf(GenProto).next
		  Object.getPrototypeOf(GenProto).next = function () { return {value: "patched"} }
		  r.push(step(g()))
		  Object.getPrototypeOf(GenProto).next = next; r.push(step(g())); checkEval(r.join(), "1,2,patched,1");
});

;__ce.end(undefined);

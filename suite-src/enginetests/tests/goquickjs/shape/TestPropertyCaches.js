/*---
description: go-quickjs TestPropertyCaches
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function get(o) { return o.x }
		  var o = {x: 1, y: 2}, r = []
		  for (var i = 0; i < 3; i++) r.push(get(o))
		  o.x = 5; r.push(get(o))
		  delete o.x; r.push(get(o))
		  checkEval(r.join(), "1,1,1,5,");
});

testCase(1, function () {
function get(o) { return o.m }
		  function C() {} C.prototype.m = "proto"
		  var o = new C(), r = []
		  for (var i = 0; i < 3; i++) r.push(get(o))
		  o.m = "own"; r.push(get(o))
		  delete o.m; C.prototype.m = "changed"; r.push(get(o))
		  checkEval(r.join(), "proto,proto,proto,own,changed");
});

testCase(2, function () {
function get(o) { return o.m }
		  function B() {} B.prototype.m = "base"
		  function C() {} C.prototype = Object.create(B.prototype)
		  var o = new C(), r = []
		  for (var i = 0; i < 3; i++) r.push(get(o))
		  C.prototype.m = "middle"; r.push(get(o))
		  Object.setPrototypeOf(o, {m: "other"}); r.push(get(o))
		  checkEval(r.join(), "base,base,base,middle,other");
});

testCase(3, function () {
function get(o) { return o.x }
		  var o = {x: 1}, r = []
		  for (var i = 0; i < 3; i++) r.push(get(o))
		  Object.defineProperty(o, "x", {get() { return "getter" }})
		  r.push(get(o)); checkEval(r.join(), "1,1,1,getter");
});

testCase(4, function () {
function get(o) { return o.x }
		  var p = {x: 1}, o = Object.create(p), r = []
		  for (var i = 0; i < 3; i++) r.push(get(o))
		  Object.defineProperty(p, "x", {get() { return "getter" }})
		  r.push(get(o)); checkEval(r.join(), "1,1,1,getter");
});

testCase(5, function () {
function get(o) { return o.b }
		  var r = []
		  for (var i = 0; i < 3; i++) r.push(get({a: i, b: i * 10}))
		  r.push(get({b: "first", a: 0}))
		  r.push(get({a: 0}))
		  checkEval(r.join(), "0,10,20,first,");
});

testCase(6, function () {
function get(o) { return o.k }
		  var r = 0
		  for (var n = 0; n < 40; n++) {
		    var o = {}; o["p" + n] = 1; o.k = n; r += get(o)
		  }
		  var p = {k: 1000}; var q = Object.create(p); q["z"] = 1
		  r += get(q); p.k = 2000; r += get(q)
		  checkEval(r, "3780");
});

testCase(7, function () {
var r = []
		  for (var n = 0; n < 40; n++) {
		    var o = {}; o["p" + n] = n; r.push(o.valueOf === Object.prototype.valueOf)
		  }
		  Object.prototype.valueOf = function () { return 1 }
		  var o = {}; o.w = 1; r.push(o.valueOf === Object.prototype.valueOf)
		  checkEval(r.every(Boolean), "true");
});

testCase(8, function () {
var Class = { create() { return function () { this.initialize.apply(this, arguments) } } }
		  var A = Class.create(); A.prototype = { initialize(x) { this.a = x } }
		  var B = Class.create(); B.prototype = { initialize(x) { this.b = x; this.a = -x } }
		  var s = 0
		  for (var i = 0; i < 20; i++) { s += new A(i).a; s += new B(i).a + new B(i).b }
		  checkEval(s, "190");
});

testCase(9, function () {
checkEval((0, eval)("\"use strict\"\n\t\t  function set(o, v) { o.x = v }\n\t\t  var o = {x: 0}\n\t\t  for (var i = 0; i < 3; i++) set(o, i)\n\t\t  Object.defineProperty(o, \"x\", {writable: false})\n\t\t  try { set(o, 9); \"no error\" } catch (e) { e.constructor.name + \" \" + o.x }"), "TypeError 2");
});

testCase(10, function () {
function set(o, v) { o.x = v }
		  var o = {x: 0}, log = []
		  for (var i = 0; i < 3; i++) set(o, i)
		  Object.defineProperty(o, "x", {set(v) { log.push(v) }})
		  set(o, 7); checkEval(log.join(), "7");
});

testCase(11, function () {
function set(o, v) { o.x = v }
		  var o = {x: 0}
		  for (var i = 0; i < 3; i++) set(o, i)
		  Object.freeze(o); set(o, 9); checkEval(o.x, "2");
});

testCase(12, function () {
function set(o) { o.y = 1 }
		  function mk() { return {x: 0} }
		  var r = []
		  for (var i = 0; i < 3; i++) { var o = mk(); set(o); r.push(o.y) }
		  var o = mk(); Object.preventExtensions(o); set(o); r.push(o.y)
		  checkEval(r.join(), "1,1,1,");
});

testCase(13, function () {
function P() {} function set(o) { o.y = 1 }
		  var log = []
		  for (var i = 0; i < 3; i++) { var o = new P(); set(o); log.push(o.hasOwnProperty("y")) }
		  Object.defineProperty(P.prototype, "y", {set(v) { log.push("setter " + v) }})
		  var o = new P(); set(o); log.push(o.hasOwnProperty("y"))
		  checkEval(log.join(), "true,true,true,setter 1,false");
});

testCase(14, function () {
checkEval((0, eval)("\"use strict\"\n\t\t  function P() {} function set(o) { o.y = 1 }\n\t\t  for (var i = 0; i < 3; i++) set(new P())\n\t\t  Object.defineProperty(Object.prototype, \"y\", {value: 0, writable: false, configurable: true})\n\t\t  try { set(new P()); \"no error\" } catch (e) { e.constructor.name }\n\t\t  finally { delete Object.prototype.y }"), "TypeError");
});

testCase(15, function () {
function V(x) { this.x = x }
		  V.prototype = {x: 0}
		  var r = []
		  for (var i = 1; i < 4; i++) r.push(new V(i).x)
		  r.push(V.prototype.x, Object.keys(new V(5)).join())
		  checkEval(r.join(), "1,2,3,0,x");
});

testCase(16, function () {
function P(a) { this.a = a; this.b = 2 }
		  var o
		  for (var i = 0; i < 3; i++) o = new P(i)
		  o.c = 3; delete o.a; o.a = 4
		  checkEval(Object.keys(o).join() + " " + o.a + o.b + o.c, "b,c,a 423");
});

testCase(17, function () {
var o
		  for (var i = 0; i < 3; i++) o = {b: 1, a: 2, 1: "one"}
		  o[0] = "zero"
		  checkEval(Object.keys(o).join(), "0,1,b,a");
});

testCase(18, function () {
function mk(n) { var o = {}; for (var i = 0; i < n; i++) o["k" + i] = i; return o }
		  var a = mk(20), b = mk(20)
		  delete a.k3; a.k3 = "again";
		  checkEval([a.k3, b.k3, a.k19, b.k19, Object.keys(a).pop(), Object.keys(b).pop()].join(), "again,3,19,19,k3,k19");
});

testCase(19, function () {
function len(o) { return o.length }
		  var r = []
		  for (var i = 0; i < 3; i++) r.push(len([1, 2, 3].slice(i)))
		  r.push(len(function (a, b) {}))
		  checkEval(r.join(), "3,2,1,2");
});

testCase(20, function () {
function nm(f) { return f.name }
		  var r = []
		  for (var i = 0; i < 3; i++) r.push(nm(function g() {}))
		  var h = function () {}; h.extra = 1; r.push(nm(h))
		  checkEval(r.join(), "g,g,g,h");
});

testCase(21, function () {
function call(a) { return a.push(1) }
		  var r = ""
		  for (var i = 0; i < 3; i++) r += call([]) + ","
		  Array.prototype.push = function () { return "patched" }
		  checkEval(r + call([]), "1,1,1,patched");
});

;__ce.end(undefined);

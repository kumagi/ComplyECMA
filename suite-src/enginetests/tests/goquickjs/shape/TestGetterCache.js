/*---
description: go-quickjs TestGetterCache
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class P { constructor(x) { this.x = x } get double() { return this.x * 2 } }
		  class Q extends P {}
		  function read(o) { return o.double }
		  var r = []; for (var i = 1; i <= 3; i++) r.push(read(new P(i)), read(new Q(i * 10)))
		  Object.defineProperty(P.prototype, "double", {get() { return "new " + this.x }, configurable: true})
		  r.push(read(new Q(5)))
		  Object.defineProperty(P.prototype, "double", {value: "data", configurable: true})
		  r.push(read(new P(1)))
		  delete P.prototype.double; r.push(read(new P(1)))
		  checkEval(r.join(), "2,20,4,40,6,60,new 5,data,");
});

testCase(1, function () {
var o = {get g() { throw new RangeError("no") }, set s(v) {}}
		  function g(o) { return o.g } function s(o) { return o.s }
		  var r = []; for (var i = 0; i < 3; i++) { try { g(o) } catch (e) { r.push(e.name) } r.push(s(o)) }
		  checkEval(r.join(), "RangeError,,RangeError,,RangeError,");
});

testCase(2, function () {
var log = [], base = {get who() { log.push(this.name); return this.name }}
		  var mid = Object.create(base), a = Object.create(mid), b = Object.create(mid)
		  a.name = "a"; b.name = "b"
		  function who(o) { return o.who }
		  checkEval([who(a), who(b), who(a), who(mid), log.length].join(), "a,b,a,,4");
});

;__ce.end(undefined);

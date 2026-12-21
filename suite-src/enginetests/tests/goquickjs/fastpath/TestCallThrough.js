/*---
description: go-quickjs TestCallThrough
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function who() { return this === globalThis ? "global" : String(this) }
		  function strictWho() { "use strict"; return String(this) }
		  function args() { return arguments.length + ":" + [].join.call(arguments) }
		  checkEval([who.call(7), who.call(), who.call(null), strictWho.call(), strictWho.call(null), strictWho.call(7),
		   args.call(0), args.call(0, 1, 2), Function.prototype.call.call(args, 0, "a"),
		   Math.max.call(null, 3, 9), [].slice.call("abc").join("")].join(), "7,global,global,undefined,null,7,0:,2:1,2,1:a,9,abc");
});

testCase(1, function () {
function Base(v) { this.v = v } function Derived(v) { Base.call(this, v * 2); this.w = v }
		  var d = new Derived(3); checkEval([d.v, d.w, d instanceof Derived].join(), "6,3,true");
});

testCase(2, function () {
var r = []
		  try { ({}).nope.call(null) } catch (e) { r.push(e.constructor.name) }
		  try { Function.prototype.call.call(5) } catch (e) { r.push(e.constructor.name) }
		  try { Function.prototype.call.call({}) } catch (e) { r.push(e.constructor.name) }
		  try { (class A {}).call({}) } catch (e) { r.push(e.constructor.name) }
		  checkEval(r.join(), "TypeError,TypeError,TypeError,TypeError");
});

;__ce.end(undefined);

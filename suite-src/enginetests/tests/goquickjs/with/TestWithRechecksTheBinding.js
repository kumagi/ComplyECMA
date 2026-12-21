/*---
description: go-quickjs TestWithRechecksTheBinding
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = []
		  var env = {Object: 1}
		  var proxy = new Proxy(env, {
		    has: function (t, k) { log.push("has:" + String(k)); return Reflect.has(t, k) },
		    get: function (t, k, r) { log.push("get:" + String(k)); return Reflect.get(t, k, r) },
		  })
		  with (proxy) { Object }
		  checkEval(log.join("|"), "has:Object|get:Symbol(Symbol.unscopables)|has:Object|get:Object");
});

testCase(1, function () {
var log = []
		  var env = {p: 1}
		  var proxy = new Proxy(env, {
		    has: function (t, k) { log.push("has:" + String(k)); return Reflect.has(t, k) },
		    get: function (t, k, r) { log.push("get:" + String(k)); return Reflect.get(t, k, r) },
		    set: function (t, k, v, r) { log.push("set:" + String(k)); return Reflect.set(t, k, v) },
		  })
		  with (proxy) { p = 2 }
		  checkEval(log.join("|"), "has:p|get:Symbol(Symbol.unscopables)|has:p|set:p");
});

testCase(2, function () {
var env = {binding: 0}
		  Object.defineProperty(env, Symbol.unscopables, {
		    get: function () { delete env.binding; return null }})
		  var out
		  with (env) {
		    out = (function () { "use strict"
		      try { return binding } catch (e) { return e.constructor.name } })()
		  }
		  checkEval(out, "ReferenceError");
});

testCase(3, function () {
var env = {binding: 0}
		  Object.defineProperty(env, Symbol.unscopables, {
		    get: function () { delete env.binding; return null }})
		  var out
		  with (env) { out = String(binding) }
		  checkEval(out, "undefined");
});

testCase(4, function () {
var log = [], env = {x: 1}
		  Object.defineProperty(env, Symbol.unscopables, {get() {
		    delete env.x
		    Object.setPrototypeOf(env, new Proxy({}, {
		      has(t, k) { log.push("has:" + k); return false },
		      get(t, k) { log.push("get:" + k); return 42 }
		    }))
		  }})
		  function read() { with (env) { return x } }
		  checkEval(String(read()) + "|" + log.join(), "undefined|has:x");
});

testCase(5, function () {
var env = {x: 1, y: 2}
		  Object.defineProperty(env, Symbol.unscopables, {get() {
		    delete env.x
		    Object.setPrototypeOf(env, {get x() { return this.y + 1 }})
		  }})
		  function read() { with (env) { return x } }
		  checkEval(String(read()), "3");
});

;__ce.end(undefined);

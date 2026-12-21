/*---
description: go-quickjs TestYieldStarForwardsEveryResumption
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function* inner() { yield 1; yield 2 }
		  function* g() { yield* inner(); yield 3 }
		  checkEval([...g()].join(","), "1,2,3");
});

testCase(1, function () {
function* inner() { yield 1; return 5 }
		  function* g() { var v = yield* inner(); yield v }
		  checkEval([...g()].join(","), "1,5");
});

testCase(2, function () {
var log = [];
		  function* inner() { try { yield 1; yield 2 } finally { log.push("f") } }
		  function* g() { yield* inner() }
		  var it = g(); it.next();
		  var r = it.return(9);
		  checkEval([log.join(","), r.value, r.done].join("|"), "f|9|true");
});

testCase(3, function () {
function* g() { yield* [1, 2] }
		  var it = g(); it.next(); checkEval(JSON.stringify(it.return(7)), "{\"value\":7,\"done\":true}");
});

testCase(4, function () {
var log = [];
		  function* g() { try { yield* [1, 2] } finally { log.push("of") } }
		  var it = g(); it.next(); it.return(3); checkEval(log.join(","), "of");
});

testCase(5, function () {
var log = [];
		  function* inner() { try { yield 1 } catch (e) { log.push("caught:" + e); yield 2 } }
		  function* g() { yield* inner() }
		  var it = g(); it.next();
		  var r = it.throw("x");
		  checkEval([log.join(","), r.value].join("|"), "caught:x|2");
});

testCase(6, function () {
var log = [];
		  var it = {};
		  it[Symbol.iterator] = function () {
		    return {next: function () { return {done: false, value: 1} },
		            "return": function () { log.push("closed"); return {} }}
		  };
		  function* g() { yield* it }
		  var i = g(); i.next();
		  try { i.throw("x") } catch (e) { log.push(e.constructor.name) }
		  checkEval(log.join(","), "closed,TypeError");
});

testCase(7, function () {
var n = 0;
		  var spy = Object.defineProperty({done: false}, "value", {get: function () { n += 1 }});
		  var it = {};
		  it[Symbol.iterator] = function () { return {next: function () { return spy }} };
		  function* g() { yield* it }
		  var i = g(); i.next(); checkEval(String(n), "0");
});

;__ce.end(undefined);

/*---
description: go-quickjs TestAssignmentToComputedMemberOrder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = []
		  var base = {}
		  base[(log.push("key"), "k")] = (log.push("value"), 1)
		  checkEval(log.join(","), "key,value");
});

testCase(1, function () {
var log = []
		  var base = {}
		  var key = {toString: function () { log.push("toString"); return "k" }}
		  base[key] = (log.push("value"), 1)
		  checkEval(log.join(",") + "|" + base.k, "value,toString|1");
});

testCase(2, function () {
var log = []
		  try { null[(log.push("key"), "k")] = (log.push("value"), 1) }
		  catch (e) { log.push(e.constructor.name) }
		  checkEval(log.join(","), "key,value,TypeError");
});

testCase(3, function () {
var log = []
		  var key = {toString: function () { log.push("toString"); return "k" }}
		  try { undefined[key] = (log.push("value"), 1) }
		  catch (e) { log.push(e.constructor.name) }
		  checkEval(log.join(","), "value,TypeError");
});

testCase(4, function () {
var log = []
		  var o = {k: 1}
		  var key = {toString: function () { log.push("toString"); return "k" }}
		  o[key] += (log.push("operand"), 2)
		  checkEval(log.join(",") + "|" + o.k, "toString,operand|3");
});

;__ce.end(undefined);

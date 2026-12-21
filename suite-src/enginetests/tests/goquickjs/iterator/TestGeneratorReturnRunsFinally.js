/*---
description: go-quickjs TestGeneratorReturnRunsFinally
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function* g() { try { yield 1; } finally {} }
		  var it = g(); it.next(); checkEval(JSON.stringify(it.return(9)), "{\"value\":9,\"done\":true}");
});

testCase(1, function () {
function* g() { try { yield 1; } finally { return 42; } }
		  var it = g(); it.next(); checkEval(JSON.stringify(it.return(9)), "{\"value\":42,\"done\":true}");
});

testCase(2, function () {
var caught = false;
		  function* g() { try { yield 1; } catch (e) { caught = true; } finally {} }
		  var it = g(); it.next(); it.return(1); checkEval(String(caught), "false");
});

testCase(3, function () {
function* g() { try { yield 1; } finally { yield 2; } }
		  var it = g(); it.next(); checkEval(JSON.stringify([it.return(9), it.next()]), "[{\"value\":2,\"done\":false},{\"value\":9,\"done\":true}]");
});

testCase(4, function () {
var log = [];
		  function* g() { try { try { yield 1; } finally { log.push("inner"); } }
		                  finally { log.push("outer"); } }
		  var it = g(); it.next(); it.return(0); checkEval(log.join(","), "inner,outer");
});

testCase(5, function () {
var log = [];
		  function f() { try { try { return 1; } finally { log.push("inner"); } }
		                 finally { log.push("outer"); } }
		  f(); checkEval(log.join(","), "inner,outer");
});

;__ce.end(undefined);

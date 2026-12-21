/*---
description: go-quickjs TestBreakInsideTryFinally
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = []
		  function f() { try { for (;;) { log.push("body"); break } } finally { log.push("fin") } }
		  f(); checkEval(log.join(","), "body,fin");
});

testCase(1, function () {
var log = []
		  function f() {
		    try { for (var i = 0; i < 3; i++) { continue } } finally { log.push("fin") }
		  }
		  f(); checkEval(log.join(","), "fin");
});

testCase(2, function () {
var log = []
		  function f() {
		    for (;;) { try { log.push("body"); break } finally { log.push("fin") } }
		    log.push("after")
		  }
		  f(); checkEval(log.join(","), "body,fin,after");
});

testCase(3, function () {
var log = []
		  function f() {
		    for (;;) {
		      try { try { break } finally { log.push("inner") } } finally { log.push("outer") }
		    }
		  }
		  f(); checkEval(log.join(","), "inner,outer");
});

testCase(4, function () {
var log = []
		  function f() {
		    out: try { for (;;) { log.push("body"); break out } } finally { log.push("fin") }
		    log.push("after")
		  }
		  f(); checkEval(log.join(","), "body,fin,after");
});

testCase(5, function () {
var log = []
		  function f() {
		    outer: for (;;) {
		      for (;;) { try { break outer } finally { log.push("fin") } }
		    }
		    log.push("after")
		  }
		  f(); checkEval(log.join(","), "fin,after");
});

testCase(6, function () {
var log = []
		  function f() {
		    try { outer: for (;;) { for (;;) { break outer } } log.push("still in try") }
		    finally { log.push("fin") }
		  }
		  f(); checkEval(log.join(","), "still in try,fin");
});

testCase(7, function () {
function f() { try { for (;;) { break } } finally { } return 42 }
		  checkEval(f(), "42");
});

testCase(8, function () {
checkEval((0, eval)("function f() {\n\t\t    try { for (;;) { break } } finally { }\n\t\t    throw new SyntaxError(\"after\")\n\t\t  }\n\t\t  try { f() } catch (e) { e.constructor.name }"), "SyntaxError");
});

;__ce.end(undefined);

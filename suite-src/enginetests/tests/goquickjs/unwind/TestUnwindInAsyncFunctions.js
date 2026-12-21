/*---
description: go-quickjs TestUnwindInAsyncFunctions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = []
		  async function f() {
		    try { for (;;) { break } await null; log.push("resumed") } finally { log.push("fin") }
		    return "done"
		  }
		  f().then(v => log.push(v))
		  checkEval(log.join(","), "");
});

testCase(1, function () {
var out = ""
		  async function f() {
		    try { for (;;) { break } await null; out += "resumed," } finally { out += "fin," }
		    return "done"
		  }
		  f().then(v => { out += v })
		  checkEval("started", "started");
});

testCase(2, function () {
function* g() {
		    for (;;) { try { break } catch (e) { yield "wrong" } }
		    yield "after"
		  }
		  checkEval([...g()].join(), "after");
});

testCase(3, function () {
var log = []
		  function* g() {
		    try { for (;;) { break } yield 1 } finally { log.push("fin") }
		  }
		  var seen = [...g()]
		  checkEval(seen.join() + "|" + log.join(), "1|fin");
});

;__ce.end(undefined);

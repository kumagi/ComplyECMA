/*---
description: go-quickjs TestUnwindWithIterators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var closed = false
		  var iterable = {[Symbol.iterator]() {
		    var i = 0
		    return {next: () => ({value: i++, done: false}),
		            return() { closed = true; return {done: true} }}
		  }}
		  function f() {
		    out: for (;;) {
		      for (const x of iterable) { try { break out } finally { } }
		    }
		    return closed
		  }
		  checkEval(f(), "true");
});

testCase(1, function () {
var log = []
		  function f() {
		    for (const x of [1, 2, 3]) {
		      try { if (x === 2) break; log.push(x) } finally { log.push("f" + x) }
		    }
		    try { null.x } catch (e) { log.push("protected") }
		    return log.join(",")
		  }
		  checkEval(f(), "1,f1,f2,protected");
});

testCase(2, function () {
function f() {
		    switch (1) { case 1: try { break } catch (e) { return "wrong" } }
		    try { null.x } catch (e) { return "ok" }
		  }
		  checkEval(f(), "ok");
});

testCase(3, function () {
function f() {
		    out: for (;;) {
		      switch (1) { case 1: try { break out } catch (e) { return "wrong" } }
		    }
		    try { null.x } catch (e) { return "ok" }
		  }
		  checkEval(f(), "ok");
});

testCase(4, function () {
var log = []
		  function f() {
		    out: for (;;) {
		      switch (1) { case 1: try { break out } finally { log.push("fin") } }
		    }
		    return log.join()
		  }
		  checkEval(f(), "fin");
});

;__ce.end(undefined);

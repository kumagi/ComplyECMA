/*---
description: go-quickjs TestBreakOutOfTryCatch
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("function f() {\n\t\t    for (;;) { try { break } catch (e) { return \"caught by a dead handler\" } }\n\t\t    throw new RangeError(\"late\")\n\t\t  }\n\t\t  try { f() } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(1, function () {
function f() {
		    var n = 0
		    for (var i = 0; i < 3; i++) { try { continue } catch (e) { return "wrong" } }
		    try { null.x } catch (e) { return "ok" }
		  }
		  checkEval(f(), "ok");
});

testCase(2, function () {
function f() {
		    out: { try { break out } catch (e) { return "wrong" } }
		    try { null.x } catch (e) { return "ok" }
		  }
		  checkEval(f(), "ok");
});

testCase(3, function () {
function f() {
		    for (;;) { try { try { break } catch (e) {} } catch (e) {} }
		    try { null.x } catch (e) { return "ok" }
		  }
		  checkEval(f(), "ok");
});

testCase(4, function () {
function f() {
		    try { for (;;) { break }; null.x } catch (e) { return "still protected" }
		  }
		  checkEval(f(), "still protected");
});

;__ce.end(undefined);

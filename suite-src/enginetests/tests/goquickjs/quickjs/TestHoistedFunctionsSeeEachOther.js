/*---
description: go-quickjs TestHoistedFunctionsSeeEachOther
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
		    function a() { return b() }
		    function b() { return 7 }
		    return String(a())
		  })(), "7");
});

testCase(1, function () {
checkEval((function () {
		    function a() { return typeof b }
		    function b() {}
		    return a()
		  })(), "function");
});

testCase(2, function () {
function a() { return b() }
		  function b() { return 7 }
		  checkEval(String(a()), "7");
});

testCase(3, function () {
checkEval((function () {
		    function f() { return 1 }
		    function f() { return 2 }
		    return String(f())
		  })(), "2");
});

testCase(4, function () {
checkEval((function () {
		    function a() { return g().next().value }
		    function* g() { yield 3 }
		    return String(a())
		  })(), "3");
});

;__ce.end(undefined);

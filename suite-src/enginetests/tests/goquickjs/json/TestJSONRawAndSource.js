/*---
description: go-quickjs TestJSONRawAndSource
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify({n: JSON.rawJSON("12345678901234567890"), s: JSON.rawJSON('"x"')}), "{\"n\":12345678901234567890,\"s\":\"x\"}");
});

testCase(1, function () {
checkEval(JSON.stringify([JSON.rawJSON(10n ** 20n)]), "[100000000000000000000]");
});

testCase(2, function () {
var r = JSON.rawJSON("1"); checkEval([JSON.isRawJSON(r), JSON.isRawJSON({rawJSON: "1"}), Object.isFrozen(r),
		   Object.getPrototypeOf(r) === null, r.rawJSON].join(), "true,false,true,true,1");
});

testCase(3, function () {
var errs = [];
		  for (var t of ["", " 1", "1 ", "{}", "[]", "1,2", "x"]) {
		    try { JSON.rawJSON(t) } catch (e) { errs.push(e.constructor.name) }
		  }
		  checkEval(errs.join(), "SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError");
});

testCase(4, function () {
var e = String.fromCharCode(92) + "u0041"; var seen = [];
		  JSON.parse('{"a": 1.0, "b": [-0, "s' + e + '"], "c": {}}', (k, v, ctx) => {
		    seen.push(k + "=" + ctx.source); return v });
		  checkEval(seen.join(), "a=1.0,0=-0,1=\"s\\u0041\",b=undefined,c=undefined,=undefined");
});

testCase(5, function () {
var s; JSON.parse('{"a": 1, "a": 2}', (k, v, ctx) => { if (k === "a") s = ctx.source; return v }); checkEval(s, "2");
});

testCase(6, function () {
var s = []; JSON.parse('[1, 2]', function (k, v, ctx) { if (k === "0") this[1] = 3;
		    if (k === "1") s.push(v, "source" in ctx); return v });
		  checkEval(s.join(), "3,false");
});

testCase(7, function () {
checkEval([JSON.rawJSON.length, JSON.isRawJSON.length].join(), "1,1");
});

;__ce.end(undefined);

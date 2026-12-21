/*---
description: go-quickjs TestDateSetters
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = [], d = new Date(NaN);
		  d.setHours({valueOf: function () { log.push("h"); return 1 }},
		             {valueOf: function () { log.push("m"); return 2 }});
		  checkEval(log.join(","), "h,m");
});

testCase(1, function () {
var d = new Date(NaN);
		  var v = {valueOf: function () { d.setTime(0); return 1 }};
		  var r = d.setDate(v);
		  checkEval([String(r), String(d.getTime())].join(","), "NaN,0");
});

testCase(2, function () {
checkEval(String(new Date(0).setHours()), "NaN");
});

testCase(3, function () {
var d = new Date(0); d.setUTCHours(5, 6);
		  checkEval(d.getUTCHours() + "," + d.getUTCMinutes(), "5,6");
});

testCase(4, function () {
checkEval(Date.prototype.toJSON.call({toISOString: function () { return "x" }}), "x");
});

testCase(5, function () {
checkEval(String(Date.prototype.toJSON.call(
		      {valueOf: function () { return NaN }, toISOString: function () { return "x" }})), "null");
});

testCase(6, function () {
checkEval(JSON.stringify({d: new Date(NaN)}), "{\"d\":null}");
});

testCase(7, function () {
checkEval(String(1 / new Date(-0).valueOf()), "Infinity");
});

testCase(8, function () {
checkEval(typeof Date(), "string");
});

testCase(9, function () {
checkEval(typeof Date(1970, 0), "string");
});

testCase(10, function () {
checkEval((0, eval)("try { new Date()[Symbol.toPrimitive](\"bad\") } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(11, function () {
checkEval(typeof new Date()[Symbol.toPrimitive]("number"), "number");
});

testCase(12, function () {
checkEval(Object.getOwnPropertyDescriptor(Date.prototype, Symbol.toPrimitive).writable + "", "false");
});

;__ce.end(undefined);

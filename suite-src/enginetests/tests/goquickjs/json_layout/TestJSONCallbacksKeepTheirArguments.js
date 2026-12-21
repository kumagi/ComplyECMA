/*---
description: go-quickjs TestJSONCallbacksKeepTheirArguments
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var kept = [];
		  JSON.stringify({a: 1, b: 2}, function (k, v) { kept.push(arguments); return v; });
		  checkEval(kept.map(a => a[0] + ":" + typeof a[1]).join(), ":object,a:number,b:number");
});

testCase(1, function () {
var kept = [];
		  JSON.stringify({a: 1, b: 2}, function (...r) { kept.push(r); return r[1]; });
		  checkEval(kept.map(a => a[0]).join(), ",a,b");
});

testCase(2, function () {
var gens = [], v = {toJSON: function* (k) { yield k; }};
		  JSON.stringify([v, v, v], function (k, x) { if (x && x.next) { gens.push(x); return 0; } return x; });
		  checkEval(gens.map(g => g.next().value).join(), "0,1,2");
});

testCase(3, function () {
var seen = [], p = [], v = {toJSON: async function (k) { await 0; seen.push(k); }};
		  JSON.stringify({a: v, b: v}); checkEval(1, "1");
});

testCase(4, function () {
var f = function (a, b) { return a + "/" + b; }.bind(null, "bound"), v = {toJSON: f}; checkEval(JSON.stringify([v, v]), "[\"bound/0\",\"bound/1\"]");
});

testCase(5, function () {
var v = {toJSON(k) { return JSON.stringify({inner: k}); }}; checkEval(JSON.stringify({a: v, b: v}), "{\"a\":\"{\\\"inner\\\":\\\"a\\\"}\",\"b\":\"{\\\"inner\\\":\\\"b\\\"}\"}");
});

testCase(6, function () {
var o = {x: 1}; o.y = {toJSON() { return JSON.stringify(o, ["x"]); }}; checkEval(JSON.stringify(o), "{\"x\":1,\"y\":\"{\\\"x\\\":1}\"}");
});

testCase(7, function () {
checkEval(JSON.stringify({a: 1}, (k, v) => k === "a" ? JSON.parse(JSON.stringify([v, v])) : v), "{\"a\":[1,1]}");
});

testCase(8, function () {
checkEval(JSON.parse('{"a":1,"b":2}', (k, v) => typeof v === "number" ? JSON.parse('{"n":' + v + '}') : v).b.n, "2");
});

;__ce.end(undefined);

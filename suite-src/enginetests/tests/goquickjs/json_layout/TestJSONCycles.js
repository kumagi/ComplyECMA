/*---
description: go-quickjs TestJSONCycles
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("var a = {}; a.self = a; try { JSON.stringify(a); } catch (e) { e.name; }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("var o = {}, x = o; for (var i = 0; i < 200; i++) x = x.n = {};\n\t\t  x.n = o; try { JSON.stringify(o); \"no\"; } catch (e) { e.name; }"), "TypeError");
});

testCase(2, function () {
checkEval((0, eval)("var o = [], x = o; for (var i = 0; i < 200; i++) { var n = []; x.push(n); x = n; }\n\t\t  x.push(o); try { JSON.stringify(o); \"no\"; } catch (e) { e.name; }"), "TypeError");
});

testCase(3, function () {
var s = {a: 1}, t = [s, s, {s: s, t: [s]}]; checkEval(JSON.stringify(t), "[{\"a\":1},{\"a\":1},{\"s\":{\"a\":1},\"t\":[{\"a\":1}]}]");
});

testCase(4, function () {
var s = [1]; var top = []; var x = top; for (var i = 0; i < 100; i++) { var n = [s]; x.push(n); x = n; }
		  checkEval(JSON.stringify(top).length, "601");
});

testCase(5, function () {
var a = {toJSON() { return 1; }}, o = {v: 1, get g() { return JSON.stringify(o, ["v"]); }}; checkEval(JSON.stringify(o), "{\"v\":1,\"g\":\"{\\\"v\\\":1}\"}");
});

testCase(6, function () {
(function () {return (0, eval)("var a = {}; a.self = a; try { JSON.stringify(a); } catch (e) { e.name; }");})()
;
checkEval((function () {return (0, eval)("var o = {}, x = o; for (var i = 0; i < 200; i++) x = x.n = {};\n\t\t  x.n = o; try { JSON.stringify(o); \"no\"; } catch (e) { e.name; }");})(), "TypeError");
checkEval((function () {return (0, eval)("var o = [], x = o; for (var i = 0; i < 200; i++) { var n = []; x.push(n); x = n; }\n\t\t  x.push(o); try { JSON.stringify(o); \"no\"; } catch (e) { e.name; }");})(), "TypeError");
checkEval((function () {return (0, eval)("var s = {a: 1}, t = [s, s, {s: s, t: [s]}]; JSON.stringify(t)");})(), "[{\"a\":1},{\"a\":1},{\"s\":{\"a\":1},\"t\":[{\"a\":1}]}]");
checkEval((function () {return (0, eval)("var s = [1]; var top = []; var x = top; for (var i = 0; i < 100; i++) { var n = [s]; x.push(n); x = n; }\n\t\t  JSON.stringify(top).length");})(), "601");
checkEval((function () {return (0, eval)("var a = {toJSON() { return 1; }}, o = {v: 1, get g() { return JSON.stringify(o, [\"v\"]); }}; JSON.stringify(o)");})(), "{\"v\":1,\"g\":\"{\\\"v\\\":1}\"}");
});

;__ce.end(undefined);

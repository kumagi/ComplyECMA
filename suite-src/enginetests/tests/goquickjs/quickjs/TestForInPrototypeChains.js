/*---
description: go-quickjs TestForInPrototypeChains
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function keys(o) { var s = []; for (var k in o) s.push(typeof k + ":" + k); return s.join(","); } checkEval(keys([5, 6]), "string:0,string:1");
});

testCase(1, function () {
function keys(o) { var s = []; for (var k in o) s.push(typeof k + ":" + k); return s.join(","); } var a = []; a[1500] = 1; a[3] = 2; checkEval(keys(a), "string:3,string:1500");
});

testCase(2, function () {
function keys(o) { var s = []; for (var k in o) s.push(typeof k + ":" + k); return s.join(","); } checkEval(keys({b: 1, a: 2, 1: 3}), "string:1,string:b,string:a");
});

testCase(6, function () {
function keys(o) { var s = []; for (var k in o) s.push(typeof k + ":" + k); return s.join(","); } var p = Object.create(null); Object.defineProperty(p, "h", {value: 1});
		  var o = Object.create(p); o.g = 1; checkEval(keys(o), "string:g");
});

testCase(7, function () {
function keys(o) { var s = []; for (var k in o) s.push(typeof k + ":" + k); return s.join(","); } checkEval(keys(Object.create([8, 9])), "string:0,string:1");
});

testCase(8, function () {
function keys(o) { var s = []; for (var k in o) s.push(typeof k + ":" + k); return s.join(","); } checkEval(keys(Object.create(new String("ab"))), "string:0,string:1");
});

testCase(9, function () {
function keys(o) { var s = []; for (var k in o) s.push(typeof k + ":" + k); return s.join(","); } var asked = []; var p = new Proxy({q: 1}, {ownKeys(t) { asked.push("keys"); return ["q"]; }});
		  checkEval(keys(Object.create(p)) + "|" + asked.join(), "string:q|keys");
});

testCase(10, function () {
function keys(o) { var s = []; for (var k in o) s.push(typeof k + ":" + k); return s.join(","); } var o = {a: 1, b: 2}; var s = ""; for (var k in o) { s += k; delete o.b; } checkEval(s, "a");
});

testCase(11, function () {
var s = []; for (var k in [1, 2]) s.push(k === String(Number(k)), k + 1); checkEval(s.join(), "true,01,true,11");
});

;__ce.end(undefined);

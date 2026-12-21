/*---
description: go-quickjs TestJSONToJSONFoundAnew
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {a: 1}, a = JSON.stringify(o) + JSON.stringify(o);
		  Object.prototype.toJSON = function () { return "up"; };
		  var b = JSON.stringify(o); delete Object.prototype.toJSON; checkEval(a + b + JSON.stringify(o), "{\"a\":1}{\"a\":1}\"up\"{\"a\":1}");
});

testCase(1, function () {
var l = [1], a = JSON.stringify(l) + JSON.stringify(l);
		  Array.prototype.toJSON = function () { return "up"; };
		  var b = JSON.stringify(l); delete Array.prototype.toJSON; checkEval(a + b + JSON.stringify(l), "[1][1]\"up\"[1]");
});

testCase(2, function () {
var o = {a: {b: 1}, get c() { Object.prototype.toJSON = function () { return "late"; }; return 2; }, d: {e: 1}};
		  var t = JSON.stringify(o); delete Object.prototype.toJSON; checkEval(t, "{\"a\":{\"b\":1},\"c\":2,\"d\":\"late\"}");
});

testCase(3, function () {
var A = class {}, B = class extends A {}, b = new B(); b.x = 1; var t = JSON.stringify(b) + JSON.stringify(b);
		  A.prototype.toJSON = function () { return "a"; }; var u = JSON.stringify(b);
		  B.prototype.toJSON = function () { return "b"; }; var v = JSON.stringify(b);
		  delete B.prototype.toJSON; delete A.prototype.toJSON; checkEval(t + u + v + JSON.stringify(b), "{\"x\":1}{\"x\":1}\"a\"\"b\"{\"x\":1}");
});

testCase(4, function () {
function P() { this.x = 1; } var a = new P(), t = JSON.stringify(a) + JSON.stringify(a);
		  Object.setPrototypeOf(P.prototype, {toJSON() { return "set"; }});
		  checkEval(t + JSON.stringify(a), "{\"x\":1}{\"x\":1}\"set\"");
});

testCase(5, function () {
var o = {x: 1}, q = {x: 2}; var t = JSON.stringify(o) + JSON.stringify(o);
		  Object.setPrototypeOf(q, {toJSON() { return "own"; }}); checkEval(t + JSON.stringify([q, o]), "{\"x\":1}{\"x\":1}[\"own\",{\"x\":1}]");
});

testCase(6, function () {
var g = 0, mk = () => ({get toJSON() { g++; return () => "got"; }, a: 1});
		  checkEval(JSON.stringify(mk()) + JSON.stringify(mk()) + JSON.stringify(mk()) + g, "\"got\"\"got\"\"got\"3");
});

testCase(7, function () {
var mk = () => ({toJSON: 1, a: 1}); checkEval(JSON.stringify(mk()) + JSON.stringify(mk()), "{\"toJSON\":1,\"a\":1}{\"toJSON\":1,\"a\":1}");
});

testCase(8, function () {
var log = 0, p = new Proxy({}, {get(t, k) { if (k === "toJSON") log++; }});
		  var o = Object.create(p); o.a = 1; var q = Object.create(p); q.a = 2;
		  checkEval(JSON.stringify([o, q, o]) + log, "[{\"a\":1},{\"a\":2},{\"a\":1}]3");
});

testCase(9, function () {
var ks = [], v = {toJSON(k) { ks.push(typeof k + k); return 1; }};
		  JSON.stringify([v, v]); JSON.stringify({x: v}); JSON.stringify(v); checkEval(ks.join(), "string0,string1,stringx,string");
});

testCase(10, function () {
BigInt.prototype.toJSON = function () { return "big"; }; var t = JSON.stringify([1n]); delete BigInt.prototype.toJSON; checkEval(t, "[\"big\"]");
});

testCase(11, function () {
(function () {return (0, eval)("var o = {a: 1}, a = JSON.stringify(o) + JSON.stringify(o);\n\t\t  Object.prototype.toJSON = function () { return \"up\"; };\n\t\t  var b = JSON.stringify(o); delete Object.prototype.toJSON; a + b + JSON.stringify(o)");})()
;
checkEval((function () {return (0, eval)("var l = [1], a = JSON.stringify(l) + JSON.stringify(l);\n\t\t  Array.prototype.toJSON = function () { return \"up\"; };\n\t\t  var b = JSON.stringify(l); delete Array.prototype.toJSON; a + b + JSON.stringify(l)");})(), "[1][1]\"up\"[1]");
checkEval((function () {return (0, eval)("var o = {a: {b: 1}, get c() { Object.prototype.toJSON = function () { return \"late\"; }; return 2; }, d: {e: 1}};\n\t\t  var t = JSON.stringify(o); delete Object.prototype.toJSON; t");})(), "{\"a\":{\"b\":1},\"c\":2,\"d\":\"late\"}");
checkEval((function () {return (0, eval)("var A = class {}, B = class extends A {}, b = new B(); b.x = 1; var t = JSON.stringify(b) + JSON.stringify(b);\n\t\t  A.prototype.toJSON = function () { return \"a\"; }; var u = JSON.stringify(b);\n\t\t  B.prototype.toJSON = function () { return \"b\"; }; var v = JSON.stringify(b);\n\t\t  delete B.prototype.toJSON; delete A.prototype.toJSON; t + u + v + JSON.stringify(b)");})(), "{\"x\":1}{\"x\":1}\"a\"\"b\"{\"x\":1}");
checkEval((function () {return (0, eval)("function P() { this.x = 1; } var a = new P(), t = JSON.stringify(a) + JSON.stringify(a);\n\t\t  Object.setPrototypeOf(P.prototype, {toJSON() { return \"set\"; }});\n\t\t  t + JSON.stringify(a)");})(), "{\"x\":1}{\"x\":1}\"set\"");
checkEval((function () {return (0, eval)("var o = {x: 1}, q = {x: 2}; var t = JSON.stringify(o) + JSON.stringify(o);\n\t\t  Object.setPrototypeOf(q, {toJSON() { return \"own\"; }}); t + JSON.stringify([q, o])");})(), "{\"x\":1}{\"x\":1}[\"own\",{\"x\":1}]");
checkEval((function () {return (0, eval)("var g = 0, mk = () => ({get toJSON() { g++; return () => \"got\"; }, a: 1});\n\t\t  JSON.stringify(mk()) + JSON.stringify(mk()) + JSON.stringify(mk()) + g");})(), "\"got\"\"got\"\"got\"3");
checkEval((function () {return (0, eval)("var mk = () => ({toJSON: 1, a: 1}); JSON.stringify(mk()) + JSON.stringify(mk())");})(), "{\"toJSON\":1,\"a\":1}{\"toJSON\":1,\"a\":1}");
checkEval((function () {return (0, eval)("var log = 0, p = new Proxy({}, {get(t, k) { if (k === \"toJSON\") log++; }});\n\t\t  var o = Object.create(p); o.a = 1; var q = Object.create(p); q.a = 2;\n\t\t  JSON.stringify([o, q, o]) + log");})(), "[{\"a\":1},{\"a\":2},{\"a\":1}]3");
checkEval((function () {return (0, eval)("var ks = [], v = {toJSON(k) { ks.push(typeof k + k); return 1; }};\n\t\t  JSON.stringify([v, v]); JSON.stringify({x: v}); JSON.stringify(v); ks.join()");})(), "string0,string1,stringx,string");
checkEval((function () {return (0, eval)("BigInt.prototype.toJSON = function () { return \"big\"; }; var t = JSON.stringify([1n]); delete BigInt.prototype.toJSON; t");})(), "[\"big\"]");
});

;__ce.end(undefined);

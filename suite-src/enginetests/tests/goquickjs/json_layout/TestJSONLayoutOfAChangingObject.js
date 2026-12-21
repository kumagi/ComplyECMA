/*---
description: go-quickjs TestJSONLayoutOfAChangingObject
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function mk() { return {get a() { delete this.b; return 1; }, b: 2, c: 3}; }
		  checkEval(JSON.stringify(mk()) + JSON.stringify(mk()), "{\"a\":1,\"c\":3}{\"a\":1,\"c\":3}");
});

testCase(1, function () {
function mk() { return {get a() { this.z = 9; return 1; }, b: 2}; }
		  checkEval(JSON.stringify(mk()) + JSON.stringify(mk()), "{\"a\":1,\"b\":2}{\"a\":1,\"b\":2}");
});

testCase(2, function () {
function mk() { return {get a() { this.b = 7; return 1; }, b: 2}; }
		  checkEval(JSON.stringify(mk()) + JSON.stringify(mk()), "{\"a\":1,\"b\":7}{\"a\":1,\"b\":7}");
});

testCase(3, function () {
function mk() { var o = {a: {toJSON() { o.b = "changed"; delete o.c; return 1; }}, b: 2, c: 3}; return o; }
		  checkEval(JSON.stringify(mk()) + JSON.stringify(mk()), "{\"a\":1,\"b\":\"changed\"}{\"a\":1,\"b\":\"changed\"}");
});

testCase(4, function () {
function mk() { var o = {a: {toJSON() { Object.defineProperty(o, "b", {get() { return "g"; }, enumerable: true}); return 1; }}, b: 2};
		  return o; } checkEval(JSON.stringify(mk()) + JSON.stringify(mk()), "{\"a\":1,\"b\":\"g\"}{\"a\":1,\"b\":\"g\"}");
});

testCase(5, function () {
function mk() { return {a: 1, b: 2, c: 3}; }
		  var f = function (k, v) { if (k === "a") { delete this.b; this.c = 4; } return v; };
		  checkEval(JSON.stringify(mk(), f) + JSON.stringify(mk(), f), "{\"a\":1,\"c\":4}{\"a\":1,\"c\":4}");
});

testCase(6, function () {
function mk() { var a = [{toJSON() { a.length = 2; a.push(9, 9, 9); return 1; }}, 2, 3]; return a; }
		  checkEval(JSON.stringify(mk()) + JSON.stringify(mk()), "[1,2,9][1,2,9]");
});

testCase(7, function () {
function mk() { var a = [{toJSON() { a.length = 1; return 1; }}, 2, 3]; return a; }
		  checkEval(JSON.stringify(mk()) + JSON.stringify(mk()), "[1,null,null][1,null,null]");
});

testCase(8, function () {
var C = class { #p = 1; q = 2; [Symbol.iterator] = 3; get r() { return 4; } };
		  var o = new C(); Object.defineProperty(o, "h", {value: 5}); checkEval(JSON.stringify(o) + JSON.stringify(new C()), "{\"q\":2}{\"q\":2}");
});

testCase(9, function () {
function mk() { var o = {a: 1, get b() { return 2; }, c: 3, d: undefined, e() {}, f: Symbol()}; return o; }
		  checkEval(JSON.stringify(mk()) + JSON.stringify(mk(), null, 1), "{\"a\":1,\"b\":2,\"c\":3}{\n \"a\": 1,\n \"b\": 2,\n \"c\": 3\n}");
});

testCase(10, function () {
function mk() { return {a: undefined}; } checkEval(JSON.stringify(mk()) + JSON.stringify(mk(), null, 2) + JSON.stringify([mk()], null, 1), "{}{}[\n {}\n]");
});

testCase(11, function () {
var o = {a: 1, b: 2}; checkEval(JSON.stringify(o) + JSON.stringify(o, ["b", "z", "a"]), "{\"a\":1,\"b\":2}{\"b\":2,\"a\":1}");
});

testCase(12, function () {
var o = {a: 1}, p = {a: 1}; p[0] = "x"; var q = new Number(3); q.a = 1;
		  checkEval(JSON.stringify([o, p, o, p, q]), "[{\"a\":1},{\"0\":\"x\",\"a\":1},{\"a\":1},{\"0\":\"x\",\"a\":1},3]");
});

testCase(13, function () {
var m = new Map(), r = /x/; m.a = 1; checkEval(JSON.stringify([m, r, m]), "[{\"a\":1},{},{\"a\":1}]");
});

testCase(14, function () {
var p = {x: 1}, o = Object.create(p); o.y = 2; var q = Object.create(p); q.y = 3; checkEval(JSON.stringify([o, q, o]), "[{\"y\":2},{\"y\":3},{\"y\":2}]");
});

testCase(15, function () {
var n = Object.create(null); n.a = 1; var m = Object.create(null); m.a = 2; checkEval(JSON.stringify([n, m, n]), "[{\"a\":1},{\"a\":2},{\"a\":1}]");
});

testCase(16, function () {
(function () {return (0, eval)("function mk() { return {get a() { delete this.b; return 1; }, b: 2, c: 3}; }\n\t\t  JSON.stringify(mk()) + JSON.stringify(mk())");})()
;
checkEval((function () {return (0, eval)("function mk() { return {get a() { this.z = 9; return 1; }, b: 2}; }\n\t\t  JSON.stringify(mk()) + JSON.stringify(mk())");})(), "{\"a\":1,\"b\":2}{\"a\":1,\"b\":2}");
checkEval((function () {return (0, eval)("function mk() { return {get a() { this.b = 7; return 1; }, b: 2}; }\n\t\t  JSON.stringify(mk()) + JSON.stringify(mk())");})(), "{\"a\":1,\"b\":7}{\"a\":1,\"b\":7}");
checkEval((function () {return (0, eval)("function mk() { var o = {a: {toJSON() { o.b = \"changed\"; delete o.c; return 1; }}, b: 2, c: 3}; return o; }\n\t\t  JSON.stringify(mk()) + JSON.stringify(mk())");})(), "{\"a\":1,\"b\":\"changed\"}{\"a\":1,\"b\":\"changed\"}");
checkEval((function () {return (0, eval)("function mk() { var o = {a: {toJSON() { Object.defineProperty(o, \"b\", {get() { return \"g\"; }, enumerable: true}); return 1; }}, b: 2};\n\t\t  return o; } JSON.stringify(mk()) + JSON.stringify(mk())");})(), "{\"a\":1,\"b\":\"g\"}{\"a\":1,\"b\":\"g\"}");
checkEval((function () {return (0, eval)("function mk() { return {a: 1, b: 2, c: 3}; }\n\t\t  var f = function (k, v) { if (k === \"a\") { delete this.b; this.c = 4; } return v; };\n\t\t  JSON.stringify(mk(), f) + JSON.stringify(mk(), f)");})(), "{\"a\":1,\"c\":4}{\"a\":1,\"c\":4}");
checkEval((function () {return (0, eval)("function mk() { var a = [{toJSON() { a.length = 2; a.push(9, 9, 9); return 1; }}, 2, 3]; return a; }\n\t\t  JSON.stringify(mk()) + JSON.stringify(mk())");})(), "[1,2,9][1,2,9]");
checkEval((function () {return (0, eval)("function mk() { var a = [{toJSON() { a.length = 1; return 1; }}, 2, 3]; return a; }\n\t\t  JSON.stringify(mk()) + JSON.stringify(mk())");})(), "[1,null,null][1,null,null]");
checkEval((function () {return (0, eval)("var C = class { #p = 1; q = 2; [Symbol.iterator] = 3; get r() { return 4; } };\n\t\t  var o = new C(); Object.defineProperty(o, \"h\", {value: 5}); JSON.stringify(o) + JSON.stringify(new C())");})(), "{\"q\":2}{\"q\":2}");
checkEval((function () {return (0, eval)("function mk() { var o = {a: 1, get b() { return 2; }, c: 3, d: undefined, e() {}, f: Symbol()}; return o; }\n\t\t  JSON.stringify(mk()) + JSON.stringify(mk(), null, 1)");})(), "{\"a\":1,\"b\":2,\"c\":3}{\n \"a\": 1,\n \"b\": 2,\n \"c\": 3\n}");
checkEval((function () {return (0, eval)("function mk() { return {a: undefined}; } JSON.stringify(mk()) + JSON.stringify(mk(), null, 2) + JSON.stringify([mk()], null, 1)");})(), "{}{}[\n {}\n]");
checkEval((function () {return (0, eval)("var o = {a: 1, b: 2}; JSON.stringify(o) + JSON.stringify(o, [\"b\", \"z\", \"a\"])");})(), "{\"a\":1,\"b\":2}{\"b\":2,\"a\":1}");
checkEval((function () {return (0, eval)("var o = {a: 1}, p = {a: 1}; p[0] = \"x\"; var q = new Number(3); q.a = 1;\n\t\t  JSON.stringify([o, p, o, p, q])");})(), "[{\"a\":1},{\"0\":\"x\",\"a\":1},{\"a\":1},{\"0\":\"x\",\"a\":1},3]");
checkEval((function () {return (0, eval)("var m = new Map(), r = /x/; m.a = 1; JSON.stringify([m, r, m])");})(), "[{\"a\":1},{},{\"a\":1}]");
checkEval((function () {return (0, eval)("var p = {x: 1}, o = Object.create(p); o.y = 2; var q = Object.create(p); q.y = 3; JSON.stringify([o, q, o])");})(), "[{\"y\":2},{\"y\":3},{\"y\":2}]");
checkEval((function () {return (0, eval)("var n = Object.create(null); n.a = 1; var m = Object.create(null); m.a = 2; JSON.stringify([n, m, n])");})(), "[{\"a\":1},{\"a\":2},{\"a\":1}]");
});

;__ce.end(undefined);

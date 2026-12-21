/*---
description: go-quickjs TestObjectCopies
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function show(o) { return Object.keys(o).map(function (k) { return k + "=" + o[k] }).join(",") }
		  var o = { a: 1, b: 2 }, r = []
		  for (var i = 0; i < 3; i++) r.push(show({ ...o, c: i }))
		  r.push(show({ z: 0, ...o }), show({ a: 9, ...o, b: 8 }), show({ ...{ a: 3, b: 4 } }), show(Object.assign({ q: 1 }, o, { b: 5 })))
		  var ne = { a: 1 }; Object.defineProperty(ne, "h", { value: 2, enumerable: false }); r.push(show({ ...ne }))
		  var s = Symbol("s"), sy = { a: 1 }; sy[s] = 2; var c = { ...sy }; r.push(c[s], Object.assign({}, sy)[s])
		  var acc = { a: 1, get b() { return "got" } }; r.push(show({ ...acc }), show(Object.assign({}, acc)))
		  r.push(show({ ...Object.create({ inherited: 1 }), own: 1 }))
		  checkEval(r.join(" | "), "a=1,b=2,c=0 | a=1,b=2,c=1 | a=1,b=2,c=2 | z=0,a=1,b=2 | a=1,b=8 | a=3,b=4 | q=1,a=1,b=5 | a=1 | 2 | 2 | a=1,b=got | a=1,b=got | own=1");
});

testCase(1, function () {
var src = { a: 1, b: 2, c: 3 }, log = []
		  var target = { set a(v) { log.push("a=" + v); delete src.b; src.c = 30; src.d = 4 } }
		  Object.assign(target, src)
		  var src2 = { a: 1, b: 2 }; for (var i = 0; i < 3; i++) Object.assign({}, src2)
		  var t2 = { set a(v) { log.push("set " + v) } }; Object.assign(t2, src2)
		  checkEval(log.join() + " | " + JSON.stringify(target) + " | " + Object.keys(target).join(), "a=1,set 1 | {\"c\":30} | a,c");
});

;__ce.end(undefined);

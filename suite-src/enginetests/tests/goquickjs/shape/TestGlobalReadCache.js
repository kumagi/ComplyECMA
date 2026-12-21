/*---
description: go-quickjs TestGlobalReadCache
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
globalThis.g1 = "a"; function read() { try { return g1 } catch (e) { return e.name } }
		  var r = [read(), read()]
		  delete globalThis.g1; r.push(read())
		  globalThis.g1 = "b"; r.push(read())
		  Object.defineProperty(globalThis, "g1", {get() { return "getter" }, configurable: true}); r.push(read())
		  delete globalThis.g1; globalThis.g1 = "c"; globalThis[0] = "zero"; r.push(read(), read())
		  delete globalThis[0]; checkEval(r.join(), "a,a,ReferenceError,b,getter,c,c");
});

testCase(1, function () {
globalThis.g4a = "A"; globalThis.g4 = "B"; function read() { return g4 }
		  var r = [read(), read()]; globalThis[5] = "index"; r.push(read())
		  delete globalThis[5]; r.push(read()); checkEval(r.join(), "B,B,B,B");
});

testCase(2, function () {
globalThis.g3 = "global"
		  function f(code) { eval(code); return g3 }
		  checkEval([f(""), f(""), f("var g3 = 'eval'"), f("")].join(), "global,global,eval,global");
});

;__ce.end(undefined);

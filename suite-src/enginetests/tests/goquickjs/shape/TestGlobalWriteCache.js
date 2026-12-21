/*---
description: go-quickjs TestGlobalWriteCache
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
globalThis.w1 = 0; function put(v) { w1 = v }
		  var r = []; put(1); put(2); r.push(w1)
		  delete globalThis.w1; put(3); r.push(w1)
		  Object.defineProperty(globalThis, "w1", {value: 4, writable: false, configurable: true}); put(5); r.push(w1)
		  var seen; Object.defineProperty(globalThis, "w1", {set(v) { seen = v }, configurable: true}); put(6); r.push(seen)
		  delete globalThis.w1; globalThis.w1 = 7; put(8); r.push(w1); checkEval(r.join(), "2,3,4,6,8");
});

testCase(1, function () {
globalThis.w2 = 0; function put(v) { "use strict"; w2 = v }
		  var r = []; put(1); put(2); r.push(w2)
		  delete globalThis.w2; try { put(3) } catch (e) { r.push(e.name) }
		  globalThis.w2 = 4; put(5); r.push(w2)
		  Object.defineProperty(globalThis, "w2", {value: 6, writable: false, configurable: true})
		  try { put(7) } catch (e) { r.push(e.name) }; r.push(w2); checkEval(r.join(), "2,ReferenceError,5,TypeError,6");
});

testCase(2, function () {
globalThis.w3 = "global"
		  function f(code, v) { eval(code); w3 = v; return w3 }
		  var r = [f("", 1), f("", 2), f("var w3", 3), globalThis.w3, f("", 4)]; checkEval(r.join(), "1,2,3,2,4");
});

;__ce.end(undefined);

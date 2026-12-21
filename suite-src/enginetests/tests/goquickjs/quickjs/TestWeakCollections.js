/*---
description: go-quickjs TestWeakCollections
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
const wm = new WeakMap(); const k = {}; wm.set(k, 5); checkEval(wm.get(k), "5");
});

testCase(1, function () {
const ws = new WeakSet(); const k = {}; ws.add(k); checkEval(ws.has(k), "true");
});

testCase(2, function () {
checkEval((0, eval)("try { new WeakMap().set(1, 2); \"no\" } catch (e) { \"rejected\" }"), "rejected");
});

;__ce.end(undefined);

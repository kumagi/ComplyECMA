/*---
description: lumen tests::weak_collections_symbol_keys
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var s=Symbol(); var m=new WeakMap(); m.set(s,1); m.get(s)
;
var s=Symbol(); var w=new WeakSet(); w.add(s); checkEval(w.has(s), "true");
});

testCase(1, function () {
checkThrows("TypeError", function () {
new WeakMap().set(Symbol.for('x'), 1)
});
});

;__ce.end(undefined);

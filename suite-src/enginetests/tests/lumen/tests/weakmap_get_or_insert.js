/*---
description: lumen tests::weakmap_get_or_insert
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var k={}; var w=new WeakMap(); [w.getOrInsert(k, 1), w.getOrInsert(k, 2)].join(',')
;
var k={}; var w=new WeakMap([[k, 9]]); checkEval(w.getOrInsertComputed(k, ()=>{throw 'no';}), "9");
});

testCase(1, function () {
checkThrows("TypeError", function () {
new WeakMap().getOrInsert(5, 1)
});
});

;__ce.end(undefined);

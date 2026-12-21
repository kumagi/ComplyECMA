/*---
description: lumen tests::map_and_set
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var m = new Map(); m.set('a',1).set('b',2); m.get('b')
;
var m = new Map([['x',10],['y',20]]); checkEval(m.size, "2");
var m = new Map(); m.set(1,'a'); checkEval(m.has(1), "true");
var m = new Map([['a',1]]); m.delete('a'); checkEval(m.size, "0");
var m = new Map([['a',1],['b',2]]); checkEval([...m.keys()].join(','), "a,b");
var m = new Map([['a',1],['b',2]]); var s=0; m.forEach(v=>s+=v); checkEval(s, "3");
var s = new Set([1,2,2,3,3,3]); checkEval(s.size, "3");
var s = new Set(); s.add(1).add(1); checkEval(s.has(1) && s.size===1, "true");
checkEval([...new Set([3,1,2])].join(','), "3,1,2");
var w = new WeakMap(); var k={}; w.set(k,5); checkEval(w.get(k), "5");
checkEval(NaN === NaN ? 'x' : (new Set([NaN]).has(NaN) ? 'svz' : 'no'), "svz");
});

testCase(1, function () {
checkThrows("TypeError", function () {
new WeakMap().set('str', 1)
});
});

;__ce.end(undefined);

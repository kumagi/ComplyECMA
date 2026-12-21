/*---
description: go-quickjs TestSpecies
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([Promise, Array, RegExp, Map, Set, ArrayBuffer]
		    .map(c => c[Symbol.species] === c).join(","), "true,true,true,true,true,true");
});

testCase(1, function () {
class P extends Promise {} checkEval(String(P.resolve(1) instanceof P), "true");
});

testCase(2, function () {
class P extends Promise {} checkEval(String(P.reject(1) instanceof P), "true");
});

testCase(3, function () {
class P extends Promise {} checkEval(String(P.resolve(1).then(x => x) instanceof P), "true");
});

testCase(4, function () {
class P extends Promise {} checkEval(String(P.resolve(1).catch(x => x) instanceof P), "true");
});

testCase(5, function () {
checkEval(String(Promise.resolve(1) instanceof Promise), "true");
});

testCase(6, function () {
var p = Promise.resolve(1); checkEval(String(Promise.resolve(p) === p), "true");
});

testCase(7, function () {
var d = Object.getOwnPropertyDescriptor(Promise, Symbol.species);
		  checkEval([typeof d.get, String(d.set), d.configurable, d.enumerable].join(","), "function,undefined,true,false");
});

;__ce.end(undefined);

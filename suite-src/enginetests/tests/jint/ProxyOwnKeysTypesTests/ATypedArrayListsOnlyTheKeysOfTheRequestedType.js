/*---
description: jint ProxyOwnKeysTypesTests::ATypedArrayListsOnlyTheKeysOfTheRequestedType
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var s = Symbol("s");
var ta = new Uint8Array(2); ta.k = 1; ta[s] = 1;
function list(keys) { return keys.map(String).join(", "); }
;
checkEval(list(Object.getOwnPropertyNames(ta)), "0, 1, k");
});

testCase(1, function () {
var s = Symbol("s");
var ta = new Uint8Array(2); ta.k = 1; ta[s] = 1;
function list(keys) { return keys.map(String).join(", "); }
;
checkEval(list(Object.getOwnPropertySymbols(ta)), "Symbol(s)");
});

testCase(2, function () {
var s = Symbol("s");
var ta = new Uint8Array(2); ta.k = 1; ta[s] = 1;
function list(keys) { return keys.map(String).join(", "); }
;
var r = []; for (var k in ta) r.push(k); checkEval(list(r), "0, 1, k");
});

testCase(3, function () {
var s = Symbol("s");
var ta = new Uint8Array(2); ta.k = 1; ta[s] = 1;
function list(keys) { return keys.map(String).join(", "); }
;
checkEval(list(Reflect.ownKeys(ta)), "0, 1, k, Symbol(s)");
});

;__ce.end(undefined);

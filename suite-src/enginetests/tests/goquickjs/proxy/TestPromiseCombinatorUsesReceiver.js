/*---
description: go-quickjs TestPromiseCombinatorUsesReceiver
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var calls = 0;
		  class P extends Promise { static resolve(v) { calls++; return super.resolve(v); } }
		  P.all([1, 2]); checkEval(String(calls), "2");
});

testCase(1, function () {
class P extends Promise {} checkEval(String(P.all([]) instanceof P), "true");
});

testCase(2, function () {
class P extends Promise {} checkEval(String(P.race([]) instanceof P), "true");
});

testCase(3, function () {
class P extends Promise {} checkEval(String(P.allSettled([]) instanceof P), "true");
});

testCase(4, function () {
var out; Promise.all([1, Promise.resolve(2)]).then(v => out = v.join(","));
		  checkEval(Promise.resolve().then(() => {}).then(() => {}).then(() => String(out)), "[object Promise]");
});

testCase(5, function () {
var out; Promise.resolve({then(res) { res(7); }}).then(v => out = v);
		  checkEval(Promise.resolve().then(() => {}).then(() => String(out)), "[object Promise]");
});

;__ce.end(undefined);

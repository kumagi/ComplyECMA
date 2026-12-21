/*---
description: go-quickjs TestProxy
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(new Proxy({a:1}, {}).a, "1");
});

testCase(1, function () {
checkEval(new Proxy({}, {get: (t,k) => "got:" + k}).x, "got:x");
});

testCase(2, function () {
const p = new Proxy({}, {set: (t,k,v) => { t[k] = v*2; return true }}); p.n = 5; checkEval(p.n, "10");
});

testCase(3, function () {
checkEval("x" in new Proxy({}, {has: () => true}), "true");
});

testCase(4, function () {
checkEval(Object.keys(new Proxy({a:1,b:2}, {})).join(","), "a,b");
});

testCase(5, function () {
checkEval(new Proxy(function(){ return 1 }, {})(), "1");
});

testCase(6, function () {
checkEval(new Proxy(function(){}, {apply: () => 42})(), "42");
});

testCase(7, function () {
checkEval(new (new Proxy(class { constructor() { this.v = 1 } }, {}))().v, "1");
});

testCase(8, function () {
checkEval(new Proxy({a:5}, {get: (t,k) => Reflect.get(t,k)}).a, "5");
});

;__ce.end(undefined);

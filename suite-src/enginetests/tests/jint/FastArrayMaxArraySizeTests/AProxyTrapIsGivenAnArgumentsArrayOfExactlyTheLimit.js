/*---
description: jint FastArrayMaxArraySizeTests::AProxyTrapIsGivenAnArgumentsArrayOfExactlyTheLimit
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function* g() { yield 0; yield 1; yield 2; }
var applied = new Proxy(function () {}, { apply(t, thisArg, args) { return args.length; } });
var constructed = new Proxy(function () {}, { construct(t, args) { return { n: args.length }; } });
;
checkEval(Reflect.apply(applied, null, { length: 3 }), "3");
});

testCase(1, function () {
function* g() { yield 0; yield 1; yield 2; }
var applied = new Proxy(function () {}, { apply(t, thisArg, args) { return args.length; } });
var constructed = new Proxy(function () {}, { construct(t, args) { return { n: args.length }; } });
;
checkEval(applied(...g()), "3");
});

testCase(2, function () {
function* g() { yield 0; yield 1; yield 2; }
var applied = new Proxy(function () {}, { apply(t, thisArg, args) { return args.length; } });
var constructed = new Proxy(function () {}, { construct(t, args) { return { n: args.length }; } });
;
checkEval(Reflect.construct(constructed, { length: 3 }).n, "3");
});

testCase(3, function () {
function* g() { yield 0; yield 1; yield 2; }
var applied = new Proxy(function () {}, { apply(t, thisArg, args) { return args.length; } });
var constructed = new Proxy(function () {}, { construct(t, args) { return { n: args.length }; } });
;
checkEval(new constructed(...g()).n, "3");
});

;__ce.end(undefined);

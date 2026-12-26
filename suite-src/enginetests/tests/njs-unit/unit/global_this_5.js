/*---
description: njs unit::global_this_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = []; for(var p in 'abc') a.push(p); checkEval(a, "0,1,2");
});

testCase(1, function () {
var a = []; for(var p in Object('abc')) a.push(p); checkEval(a, "0,1,2");
});

testCase(2, function () {
var o = Object('abc'); var x = Object.create(o);x.a = 1; x.b = 2;var a = []; for(var p in x) a.push(p); checkEval(a, "a,b,0,1,2");
});

testCase(3, function () {
var o = Object.create(Math); o.abs = -5; checkEval(Math.abs(o.abs), "5");
});

testCase(4, function () {
checkEval(Object.prototype.toString.call(Object.prototype), "[object Object]");
});

testCase(5, function () {
checkEval(Object.prototype.toString.call(new Array), "[object Array]");
});

testCase(6, function () {
checkEval(Object.prototype.toString.call(new URIError), "[object Error]");
});

testCase(7, function () {
checkEval(Object.prototype.toString.call(URIError.prototype), "[object Object]");
});

testCase(8, function () {
checkEval(Object.prototype, "[object Object]");
});

testCase(9, function () {
checkEval(Object.prototype.valueOf.prototype, "undefined");
});

testCase(10, function () {
checkThrows("TypeError", function () {
Object.prototype.valueOf.call()
});
});

testCase(11, function () {
checkThrows("TypeError", function () {
Object.prototype.valueOf.call(null)
});
});

testCase(12, function () {
checkEval([false, NaN, Symbol(), ''].map((x) => Object.prototype.valueOf.call(x)).map((x) => Object.prototype.toString.call(x)), "[object Boolean],[object Number],[object Symbol],[object String]");
});

testCase(13, function () {
checkEval(Object.constructor === Function, "true");
});

testCase(14, function () {
checkEval(({}).__proto__ === Object.prototype, "true");
});

;__ce.end(undefined);

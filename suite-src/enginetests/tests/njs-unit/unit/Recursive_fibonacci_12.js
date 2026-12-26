/*---
description: njs unit::Recursive_fibonacci_12
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var F = function() {}, a = {t: 1}, b = {t: 2}, x, y; F.prototype = a; x = new F();F.prototype = b; y = new F();checkEval(x.t == 1 && y.t == 2, "true");
});

testCase(1, function () {
function A(){}; A.tag = 'A'; var a = new A();(function B(){}).prototype = A.prototype;checkEval(a.constructor.tag, "A");
});

testCase(2, function () {
function A(){}; A.tag = 'A'; var a = new A();(function B(){}).prototype = a.constructor.prototype;checkEval(a.constructor.tag, "A");
});

testCase(3, function () {
var x = {}, y = function() {}, z; y.prototype = x; z = new y();checkEval((z instanceof y) && (z.__proto__ == y.prototype) && (x.isPrototypeOf(z)), "true");
});

testCase(4, function () {
checkEval([undefined, null, false, NaN, ''].map((x) => { var f = function() {}; f.prototype = x;               return Object.getPrototypeOf(new f()); }).every((x) => x == Object.prototype), "true");
});

testCase(5, function () {
checkEval([undefined, null, false, NaN, ''].map((x) => { var f = function() {}; f.prototype = x; return f; }).map((x) => { try { return ({} instanceof x) ? 1 : 2; }               catch (e) { return (e instanceof TypeError) ? 3 : 4; } }).every((x) => x == 3), "true");
});

testCase(6, function () {
checkThrows("TypeError", function () {
new decodeURI('%00')
});
});

testCase(7, function () {
checkThrows("TypeError", function () {
new ''.toString
});
});

testCase(8, function () {
function F() { return Number }var o = new (F())(5);checkEval(typeof o +' '+ o, "object 5");
});

testCase(9, function () {
function F() { return Number }var o = new (F());checkEval(typeof o +' '+ o, "object 0");
});

testCase(10, function () {
var o = new function F() { return Number }()(5);checkEval(typeof o +' '+ o, "number 5");
});

testCase(11, function () {
var o = new (function F() { return Number }())(5);checkEval(typeof o +' '+ o, "object 5");
});

testCase(12, function () {
var o = new (new function F() { return Number }())(5);checkEval(typeof o +' '+ o, "object 5");
});

testCase(13, function () {
var o = new new function F() { return Number }()(5);checkEval(typeof o +' '+ o, "object 5");
});

testCase(14, function () {
var b; function F(x) { return {a:x} }function G(y) { b = y; return F }var o = new G(3)(5);checkEval(b + ' ' + o.a, "3 5");
});

;__ce.end(undefined);

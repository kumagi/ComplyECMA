/*---
description: njs unit::Multiple_return_from_try
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var r = 0; function f(i, n) {   try {       var a = 'x';       if (i != 0) {         return a.repeat(n);      } else {         return;      }   }   catch (e) {  }    finally { r++; }};checkEval([f(1,1), f(1,2), f(0), r], "x,xx,,3");
});

testCase(1, function () {
var r = 0; function f(i) {   try {       return i;   }   catch (e) {  }    finally { r++; }};checkEval([f(true), f(false), r], "true,false,2");
});

testCase(2, function () {
var r = 0; function f(i, n) {   try {       throw 1;   }   catch (e) {        var a = 'x';       if (i != 0) {         return a.repeat(n);      } else {         return;      }   }    finally { r++; }};checkEval([f(1,1), f(1,2), f(0), r], "x,xx,,3");
});

testCase(3, function () {
function f() {   try {       return 'a';   }   catch (e) {     }    finally {       return 'b';    }}; checkEval(f(), "b");
});

testCase(4, function () {
checkEval((function (f, val) {   try { return f(val); }   finally { return val; }})(function () {throw 'a'}, 'v'), "v");
});

testCase(5, function () {
checkEval((function() { try { return ['a'];} finally {} } )(), "a");
});

testCase(6, function () {
checkEval(evalText("function f(){}; try {f((new RegExp('a**')))} catch (e) { }"), "undefined");
});

testCase(7, function () {
checkEval(evalText("function f(){}; try {f(f((new RegExp('a**'))))} catch (e) { }"), "undefined");
});

testCase(8, function () {
function f(){}; checkEval((function(){try {f(f((new RegExp('a**'))))} catch (e) { return 1}})(), "1");
});

testCase(9, function () {
var before, during, after;try {    throw 'exception';} catch (err) {    before = err;    for (var err in { name: null }) {        during = err;    }    after = err;}checkEval([before === 'exception', during === 'name', after === 'name'], "true,true,true");
});

testCase(10, function () {
var arr = [];foo = "outside";try {    throw new Error();}catch (foo) {    var foo = "inside";    arr.push(foo);}arr.push(foo);checkEval(arr, "inside,outside");
});

testCase(11, function () {
var o = { valueOf: function() { return '3' } }; checkEval(--o, "2");
});

testCase(12, function () {
var o = { valueOf: function() { return [3] } }; checkEval(--o, "NaN");
});

testCase(13, function () {
var o = { valueOf: function() { return '3' } }; checkEval(10 - o, "7");
});

testCase(14, function () {
var o = { valueOf: function() { return [3] } }; checkEval(10 - o, "NaN");
});

;__ce.end(undefined);

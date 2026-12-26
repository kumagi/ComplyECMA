/*---
description: njs unit::Symbol_7
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {[Symbol.isConcatSpreadable]:true}; delete o[Symbol.isConcatSpreadable];checkEval(o[Symbol.isConcatSpreadable], "undefined");
});

testCase(1, function () {
var o = {get [Symbol.isConcatSpreadable](){return true}}; checkEval(o[Symbol.isConcatSpreadable], "true");
});

testCase(2, function () {
checkEval(({[Symbol.isConcatSpreadable]:()=>true})[Symbol.isConcatSpreadable](), "true");
});

testCase(3, function () {
var o = {}; o[Symbol.isConcatSpreadable] = true; checkEval(Object.getOwnPropertyDescriptors(o)[Symbol.isConcatSpreadable].value, "true");
});

testCase(4, function () {
var o = Object.defineProperties({}, {[Symbol.isConcatSpreadable]:{value:true}}); checkEval(o[Symbol.isConcatSpreadable], "true");
});

testCase(5, function () {
var o = Object.defineProperty({}, Symbol.isConcatSpreadable, {configurable:false, writable:false, value:true}); checkEval(o[Symbol.isConcatSpreadable], "true");
});

testCase(6, function () {
var o = {}; o[Symbol.isConcatSpreadable] = true; checkEval(Object.getOwnPropertyDescriptor(o, Symbol.isConcatSpreadable).value, "true");
});

testCase(7, function () {
var a = [1];var b = [2, /**/, 4, 5];Object.defineProperty(b.__proto__, 1, {    get: () => {        b.length = 10**6;        return 3;    }});checkEval(a.concat(b), "1,2,3,4,5");
});

testCase(8, function () {
Boolean.prototype.length = 2;Boolean.prototype[0] = 'a';Boolean.prototype[1] = 'b';Boolean.prototype[Symbol.isConcatSpreadable] = true;checkEval([].concat(new Boolean(true)), "a,b");
});

testCase(9, function () {
var o = {}, n = 5381 /* NJS_DJB_HASH_INIT */;while(n--) o[Symbol()] = 'test'; checkEval(o[''], "undefined");
});

testCase(12, function () {
checkEval(typeof Object.getOwnPropertySymbols(globalThis), "object");
});

;__ce.end(undefined);

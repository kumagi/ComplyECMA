/*---
description: njs unit::very_long_test_under_MSAN_27
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(decodeURIComponent.name, "decodeURIComponent");
});

testCase(1, function () {
checkEval(decodeURIComponent.length, "1");
});

testCase(2, function () {
checkEval(decodeURIComponent('%7e%7d%7c%7b%60%5f%5e%5d%5c%5b%40%3f%3e%3d%3c%3b%3a%2f%2e%2c%2b%2a%29%28%27%26%25%24%23%22%21%20'), "~}|{`_^]\\[@?>=<;:/.,+*)('&%$#\"! ");
});

testCase(3, function () {
checkEval(decodeURI('%41%42%43').length, "3");
});

testCase(4, function () {
checkEval(decodeURI('%D0%B0%D0%B1%D0%B2').length, "3");
});

testCase(5, function () {
checkEval([ '%', '%0', '%QQ', '%C0%' + '0', '%C0%10', '%C0%80', '%DC%C7', '%80%81%82', '%EF%5C%A0', '%EF%A0%5E', '%E0%EF%' + '0', '%E0%EF%A0', '%E0%A0%EF', '%F0%A2%95%' + '0', '%FF%A2%95%BB',].every(v=>{try { decodeURI(v)} catch(e) {return e.name == 'URIError'}}), "true");
});

testCase(6, function () {
checkEval([ 'abc', 'αβγ', '𝟘𝟙𝟚𝟛', String.fromCodePoint(0x20000),].every(v=>decodeURI(encodeURI(v)) === v), "true");
});

testCase(7, function () {
checkEval([encodeURI, encodeURIComponent, decodeURI, decodeURIComponent].every(v=>{var r = v(); return (typeof r === 'string') && r === 'undefined';}), "true");
});

testCase(8, function () {
var a = [1,2,3];Object.defineProperty(a, '1', {enumerable:false});checkEval(JSON.stringify(a), "[1,2,3]");
});

testCase(9, function () {
checkEval(JSON.stringify({a:"b",c:19,e:null,t:true,f:false}), "{\"a\":\"b\",\"c\":19,\"e\":null,\"t\":true,\"f\":false}");
});

testCase(10, function () {
checkEval(JSON.stringify({a:1, b:undefined}), "{\"a\":1}");
});

testCase(11, function () {
checkEval(JSON.stringify({a:1, b:Symbol()}), "{\"a\":1}");
});

testCase(12, function () {
var o = {a:1, c:2};Object.defineProperty(o, 'b', {enumerable:false, value:3});checkEval(JSON.stringify(o), "{\"a\":1,\"c\":2}");
});

testCase(13, function () {
checkEval(JSON.stringify({a:{}, b:[function(v){}]}), "{\"a\":{},\"b\":[null]}");
});

testCase(14, function () {
checkEval(JSON.stringify(RegExp()), "{}");
});

;__ce.end(undefined);

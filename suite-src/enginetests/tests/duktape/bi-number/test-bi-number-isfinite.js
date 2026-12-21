/*---
description: duk bi-number/test-bi-number-isfinite.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-base.js]
flags: [noStrict]
---*/
/*===
function
propdesc isFinite: value=function:isFinite, writable=true, enumerable=false, configurable=true
propdesc length: value=1, writable=false, enumerable=false, configurable=true
propdesc name: value="isFinite", writable=false, enumerable=false, configurable=true
-Infinity false
-1e+100 true
-1234567890.2 true
-305419896 true
-0 true
0 true
305419896 true
1234567890.2 true
1e+100 true
Infinity false
NaN false
undefined false
null false
"" false
"123" false
true false
false false
[object Object] false
===*/

/*@include util-base.js@*/

print(typeof Number.isFinite);
print(Test.getPropDescString(Number, 'isFinite'));
print(Test.getPropDescString(Number.isFinite, 'length'));
print(Test.getPropDescString(Number.isFinite, 'name'));

[
    -1 / 0, -1e100, -1234567890.2, -0x12345678, -0,
    +0, 0x12345678, 1234567890.2, 1e100, 1 / 0,
    0 / 0,
    void 0, null, '', '123', true, false,
    { valueOf: function () { return 123.0; } }
].forEach(function (v) {
    print(Test.valueToString(v), Test.valueToString(Number.isFinite(v)));
});


;__ce.end("function\npropdesc isFinite: value=function:isFinite, writable=true, enumerable=false, configurable=true\npropdesc length: value=1, writable=false, enumerable=false, configurable=true\npropdesc name: value=\"isFinite\", writable=false, enumerable=false, configurable=true\n-Infinity false\n-1e+100 true\n-1234567890.2 true\n-305419896 true\n-0 true\n0 true\n305419896 true\n1234567890.2 true\n1e+100 true\nInfinity false\nNaN false\nundefined false\nnull false\n\"\" false\n\"123\" false\ntrue false\nfalse false\n[object Object] false\n");

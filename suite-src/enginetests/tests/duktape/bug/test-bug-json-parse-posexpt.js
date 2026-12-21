/*---
description: duk bug/test-bug-json-parse-posexpt.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  JSON number parsing bug in Duktape 1.0 for explicitly positive exponents,
 *  eval() works.
 */

/*===
150
150
===*/

function testJson() {
    // The parse error here is caused by the exponent plus sign.
    print(JSON.parse('1.50e+2'));
}

function testEval() {
    print(eval('1.50e+2'));
}

testJson();
testEval();


;__ce.end("150\n150\n");

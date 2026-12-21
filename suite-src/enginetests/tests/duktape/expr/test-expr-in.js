/*---
description: duk expr/test-expr-in.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  'in' operator (E5 Section 11.8.7).
 */

var obj;
var arr;

/*===
true false
===*/

obj = {foo:1};
print('foo' in obj, 'bar' in obj);

/*===
true true false
===*/

arr = [1,2];
print('0' in arr, '1' in arr, '2' in arr);

/* More coverage is provided by: test-expr-relop.js */


;__ce.end("true false\ntrue true false\n");

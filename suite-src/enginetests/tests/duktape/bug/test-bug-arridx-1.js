/*---
description: duk bug/test-bug-arridx-1.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Development time bug caused by too lenient string-to-array-index
 *  conversion.
 */

/*===
quux
quux
undefined
===*/

var arr = [ 'foo', 'bar', 'quux', 'baz' ];
print(arr[2]);
print(arr['2']);
print(arr['02']);  // should be undefined, '02' is not an array index compatible string


;__ce.end("quux\nquux\nundefined\n");

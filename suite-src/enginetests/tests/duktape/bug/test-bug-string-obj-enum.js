/*---
description: duk bug/test-bug-string-obj-enum.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
0 string 0
1 string 1
2 string 2
3 string length
===*/

/* The virtual 'length' property of a string object (as opposed to a
 * string value) was not included in getOwnPropertyNames() output.
 */

var obj = Object.getOwnPropertyNames(new String('foo'));
var i;

for (i = 0; i < obj.length; i++) {
    print(i, typeof obj[i], obj[i]);
}


;__ce.end("0 string 0\n1 string 1\n2 string 2\n3 string length\n");

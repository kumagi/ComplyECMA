/*---
description: duk bi-string/test-bi-string-proto-slice-comp.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Compare slice() against substr() and substring().
 */

var str = new String('abcdefghij');

/*===
10
de 
de de
defgh fgh
===*/

print(str.length);

// slice won't swap arguments like substring()
print(str.slice(3, 5), str.slice(5, 3));
print(str.substring(3, 5), str.substring(5, 3));

// substring() takes a start and end offset as arguments, but
// substr() takes a start offset and *length*
print(str.substr(3, 5), str.substr(5, 3));


;__ce.end("10\nde \nde de\ndefgh fgh\n");

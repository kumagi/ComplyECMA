/*---
description: duk bug/test-bug-for-var-in.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
0
1
2
0
1
2
===*/

/* Latter variant was broken at some point */

var test = 'Foo';

for (i in test) {
    print(i)
}

for (var i in test) {
    print(i)
}


;__ce.end("0\n1\n2\n0\n1\n2\n");

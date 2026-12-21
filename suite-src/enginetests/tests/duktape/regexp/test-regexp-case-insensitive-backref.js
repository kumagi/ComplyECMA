/*---
description: duk regexp/test-regexp-case-insensitive-backref.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Spot check of case insensitive backref matching.
 */

var m;

/*===
fooFOO foo FOO
===*/

m = /^(...)(\1)$/i.exec('fooFOO');
print(m[0], m[1], m[2]);


;__ce.end("fooFOO foo FOO\n");

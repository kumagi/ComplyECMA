/*---
description: duk bi-misc/test-bi-length.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Check .length values for builtins.
 */

/*===
7
1
===*/

// XXX: just a spot check for now

// .length of a top level function
print(Date.length);

// .length of a member function (different handling in init data)
print(Date.prototype.setYear.length);


;__ce.end("7\n1\n");

/*---
description: duk misc/test-misc-zerosign.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  A simple zero sign behavior test.
 *
 *  Comprehensive tests of zero sign behavior belong in e.g. arithmetic
 *  operation tests.
 */

/*===
Infinity number
-Infinity number
===*/

var t;

t = 1 / +0;
print(t, typeof t);

t = 1 / -0;
print(t, typeof t);


;__ce.end("Infinity number\n-Infinity number\n");

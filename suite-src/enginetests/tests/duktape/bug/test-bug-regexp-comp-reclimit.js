/*---
description: duk bug/test-bug-regexp-comp-reclimit.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
compiled ok
===*/

/* The regexp compiler had a bug: recursion depth was incremented but never
 * decremented.  Hence a sequence of disjunctions, while having a low maximum
 * recursion depth, will trigger the recursion limit.
 */
var t, i;
var r;

t = '^';
for (i = 0; i < 100; i++) {
    t = t + '(?:a|b)';
}

r = new RegExp(t);
print('compiled ok');


;__ce.end("compiled ok\n");

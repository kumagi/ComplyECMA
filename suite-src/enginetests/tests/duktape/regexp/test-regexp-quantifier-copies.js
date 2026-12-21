/*---
description: duk regexp/test-regexp-quantifier-copies.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
var r, t;

/*===
abbababbab,b object
===*/

try {
    r = eval("/^(a|b){10}$/");
    t = r.exec('abbababbab');
    print(t, typeof t);
} catch (e) {
    print(e.name);
}

/*===
null object
===*/

try {
    r = eval("/^(a|b){1000}$/");
    t = r.exec('abbababbab');
    print(t, typeof t);
} catch (e) {
    print(e.name);
}

/*===
RangeError
===*/

/* This is supposed to work by the specification, but the implementation
 * imposes an internal maximum on atom copy count.
 *
 * So we test for that behavior.  Rhino and V8 (and others) will thus
 * intentionally fail this test.
 */

try {
    r = eval("/^(a|b){100000}$/");
    t = r.exec('abbababbab');
    print(t, typeof t);
} catch (e) {
    print(e.name);
}


;__ce.end("abbababbab,b object\nnull object\nRangeError\n");

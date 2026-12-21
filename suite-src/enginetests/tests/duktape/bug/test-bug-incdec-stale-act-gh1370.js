/*---
description: duk bug/test-bug-incdec-stale-act-gh1370.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Stale 'act' pointer in pre/post inc/dec handling.
 *  https://github.com/svaarala/duktape/issues/1370
 *

/*===
RangeError
===*/

try {
    (function foo() {
       foo--; foo();
    })();
} catch (e) {
    print(e.name);  // eventual RangeError
}


;__ce.end("RangeError\n");

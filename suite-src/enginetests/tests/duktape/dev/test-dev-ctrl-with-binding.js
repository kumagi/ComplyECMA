/*---
description: duk dev/test-dev-ctrl-with-binding.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
Infinity
===*/

with (Number) {
    /* binds to Number.POSITIVE_INFINITY */
    print(POSITIVE_INFINITY);
}

/* XXX: more tests */


;__ce.end("Infinity\n");

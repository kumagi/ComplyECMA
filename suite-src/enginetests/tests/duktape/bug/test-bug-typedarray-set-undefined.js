/*---
description: duk bug/test-bug-typedarray-set-undefined.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
TypeError
===*/

var x = new Float64Array(2)
try {
    x.set(undefined)
} catch (e) {
    print(e.name);
}


;__ce.end("TypeError\n");

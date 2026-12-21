/*---
description: duk bug/test-bug-regexp-dash-assert.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
true
===*/

function test() {
    var re = /[--]/;
    print(re.test('-'));
}

test();


;__ce.end("true\n");

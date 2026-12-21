/*---
description: duk bi-regexp/test-bi-regexp-getter-inherit.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
TypeError
===*/

try {
    var R = /foo/;
    var O = Object.create(R);
    print(O.source);
} catch (e) {
    print(e.name);
}


;__ce.end("TypeError\n");

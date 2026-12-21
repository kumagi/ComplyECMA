/*---
description: duk bi-regexp/test-bi-regexp-proto-tostring.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
/foo/gm
/(?:)/
/undefined/undefined
/troll/face
===*/

function test() {
    var re = /foo/gm;
    print(RegExp.prototype.toString.call(re));

    // Must be generic: for RegExp.prototype or any other object
    // would normally return '/undefined/undefined', based on an
    // actual .source and .flags lookup.
    re = RegExp.prototype;
    print(RegExp.prototype.toString.call(re));
    re = {};
    print(RegExp.prototype.toString.call(re));
    re = { source: 'troll', flags: 'face' };
    print(RegExp.prototype.toString.call(re));
}

test();


;__ce.end("/foo/gm\n/(?:)/\n/undefined/undefined\n/troll/face\n");

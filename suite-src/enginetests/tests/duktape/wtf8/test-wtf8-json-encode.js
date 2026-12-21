/*---
description: duk wtf8/test-wtf8-json-encode.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
"foo<55296><56320>bar<55723><57325>quux<55296>baz<56320>quuux<56320><55296>quuuux"
===*/

function test() {
    var v = 'foo\ud800\udc00bar\ud9ab\udfedquux\ud800baz\udc00quuux\udc00\ud800quuuux';
    var e = JSON.stringify(v).replace(/./g, function (c) { if (c.charCodeAt(0) < 0x80) { return c; } else { return '<' + c.charCodeAt(0) + '>'; } });
    print(e);
}

test();


;__ce.end("\"foo<55296><56320>bar<55723><57325>quux<55296>baz<56320>quuux<56320><55296>quuuux\"\n");

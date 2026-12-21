/*---
description: duk wtf8/test-wtf8-string-lastindexof-2.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
7
7
7
-1
===*/

function test() {
    var x = 'foobar\u{cafe}foo\u{1f98a}';
    //print(Duktape.enc('jx', x));
    //print(x.length);
    print(x.lastIndexOf('foo'));
    print(x.lastIndexOf('foo\u{1f98a}'));
    print(x.lastIndexOf('foo\u{d83e}'));  // High surrogate of U+1F98A
    print(x.lastIndexOf('foo\u{d83f}'));
}

test();


;__ce.end("7\n7\n7\n-1\n");

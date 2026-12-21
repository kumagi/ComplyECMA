/*---
description: duk wtf8/test-wtf8-string-indexof-1.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
3
3
4
0
3
19
0
===*/

function test() {
    var fox = '\u{1f98a}';  // U+D83E U+DD8A
    var str = 'foo' + fox + 'bar' + fox + 'quux' + fox + 'baz';

    print(str.indexOf(fox));
    print(str.indexOf('\ud83e'));
    print(str.indexOf('\udd8a'));
    print(str.indexOf(''));
    print(str.indexOf('', 3));
    print(str.indexOf('', 999));
    print(str.indexOf('', -999));
}

test();


;__ce.end("3\n3\n4\n0\n3\n19\n0\n");

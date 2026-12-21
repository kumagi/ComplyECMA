/*---
description: duk wtf8/test-wtf8-string-startswith-endswith-1.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
true
true
false
true
false
true
===*/

function test() {
    var fox = '\u{1f98a}';  // U+D83E U+DD8A
    var str = fox + 'foobar' + fox;

    print(str.startsWith(fox));
    print(str.startsWith('\ud83e'));
    print(str.startsWith('\udd8a'));
    print(str.endsWith(fox));
    print(str.endsWith('\ud83e'));
    print(str.endsWith('\udd8a'));
}

test();


;__ce.end("true\ntrue\nfalse\ntrue\nfalse\ntrue\n");

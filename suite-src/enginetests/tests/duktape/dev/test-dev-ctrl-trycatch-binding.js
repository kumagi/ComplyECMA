/*---
description: duk dev/test-dev-ctrl-trycatch-binding.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
foo
bar
foo
===*/

try {
    throw 'foo';
} catch (e) {
    print(e);

    try {
        throw 'bar';
    } catch (e) {
        /* new, shadowing lex env here */
        print(e);
        /* old lex env restored before inner try completes */
    }

    print(e);
}


;__ce.end("foo\nbar\nfoo\n");

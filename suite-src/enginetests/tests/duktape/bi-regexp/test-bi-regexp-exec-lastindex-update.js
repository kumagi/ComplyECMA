/*---
description: duk bi-regexp/test-bi-regexp-exec-lastindex-update.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
0
0 true false false
3
3 true false false
3
3 false false false
TypeError
3
3 false false false
===*/

function test() {
    var R = /foo/g;

    function dump() {
        print(R.lastIndex);
        var pd = Object.getOwnPropertyDescriptor(R, 'lastIndex');
        print(pd.value, pd.writable, pd.enumerable, pd.configurable);

    }

    dump();
    R.exec('foofoofoo');
    dump();
    Object.defineProperty(R, 'lastIndex', { writable: false });
    dump();

    // The update of .lastIndex must use Set() semantics, i.e. fail
    // if not writable.
    try {
        R.exec('foofoofoo');
    } catch (e) {
        print(e.name);
    }

    dump();
}

test();


;__ce.end("0\n0 true false false\n3\n3 true false false\n3\n3 false false false\nTypeError\n3\n3 false false false\n");

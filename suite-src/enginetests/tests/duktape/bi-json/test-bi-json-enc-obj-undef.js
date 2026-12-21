/*---
description: duk bi-json/test-bi-json-enc-obj-undef.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
{}
{}
{"bar":2}
{}
===*/

function objectUndefinedTest() {
    var obj;

    obj = {}
    print(JSON.stringify(obj));

    obj = { foo: undefined };
    print(JSON.stringify(obj));

    obj = { foo: undefined, bar: 2, quux: undefined };
    print(JSON.stringify(obj));

    // all values become undefined after the replacer
    obj = { foo: 1, bar: 2, quux: 3, baz: 4 };
    print(JSON.stringify(obj, function repl(k,v) { if (k !== '') { return; } else { return v; } }));

}

objectUndefinedTest();


;__ce.end("{}\n{}\n{\"bar\":2}\n{}\n");

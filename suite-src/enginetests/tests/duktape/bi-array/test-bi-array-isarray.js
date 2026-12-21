/*---
description: duk bi-array/test-bi-array-isarray.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
boolean false
boolean false
boolean false
boolean false
boolean false
boolean false
boolean true
boolean false
boolean false
===*/

function basicTest() {
    function test(x) {
        var t = Array.isArray(x);
        print(typeof t, t);
    }

    test(undefined);
    test(null);
    test(true);
    test(false);
    test(123);
    test('foo');
    test([1,2]);
    test({ foo: 1, bar:2 });
    test(function(){});
}

basicTest();


;__ce.end("boolean false\nboolean false\nboolean false\nboolean false\nboolean false\nboolean false\nboolean true\nboolean false\nboolean false\n");

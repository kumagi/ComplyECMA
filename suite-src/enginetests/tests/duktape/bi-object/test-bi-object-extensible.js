/*---
description: duk bi-object/test-bi-object-extensible.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
extensible: true
extensible: false
extensible: false
undefined
bar
===*/

function basicTest() {
    function printObj(o) {
        print('extensible: ' + Object.isExtensible(o));
    }

    var proto = {};
    var obj = Object.create(proto);

    printObj(obj);
    Object.preventExtensions(obj);
    printObj(obj);
    Object.preventExtensions(obj);
    printObj(obj);

    try {
        obj.foo = 'bar';
    } catch (e) {
        print(e.name);
    }

    print(obj.foo);

    // ancestor can still be extended

    try {
        proto.foo = 'bar';
    } catch (e) {
        print(e.name);
    }

    print(obj.foo);
}

basicTest();

/*===
isExtensible 0
false
isExtensible 1
false
isExtensible 2
false
isExtensible 3
false
isExtensible 4
false
isExtensible 5
false
isExtensible 6
true
isExtensible 7
true
preventExtensions 0
undefined
preventExtensions 1
null
preventExtensions 2
true
preventExtensions 3
false
preventExtensions 4
123
preventExtensions 5
foo
preventExtensions 6
1,2,3
preventExtensions 7
[object Object]
===*/

function coercionTest() {
    // Note: ES5 behavior was to throw a TypeError for non-object values.  ES2015
    // changes this to treat them as already non-extensible objects instead.
    // This goes for undefined and null too, even though they are not normally
    // object coercible!

    var values = [ undefined, null, true, false, 123, 'foo', [1,2,3], { foo: 1, bar: 1 } ];

    for (i = 0; i < values.length; i++) {
        print('isExtensible', i);
        print(Object.isExtensible(values[i]));
    }

    for (i = 0; i < values.length; i++) {
        print('preventExtensions', i);
        print(Object.preventExtensions(values[i]));
    }
}

coercionTest();


;__ce.end("extensible: true\nextensible: false\nextensible: false\nundefined\nbar\nisExtensible 0\nfalse\nisExtensible 1\nfalse\nisExtensible 2\nfalse\nisExtensible 3\nfalse\nisExtensible 4\nfalse\nisExtensible 5\nfalse\nisExtensible 6\ntrue\nisExtensible 7\ntrue\npreventExtensions 0\nundefined\npreventExtensions 1\nnull\npreventExtensions 2\ntrue\npreventExtensions 3\nfalse\npreventExtensions 4\n123\npreventExtensions 5\nfoo\npreventExtensions 6\n1,2,3\npreventExtensions 7\n[object Object]\n");

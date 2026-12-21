/*---
description: duk bi-reflect/test-bi-reflect-getownpropdesc.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Reflect.getOwnPropertyDescriptor()
 */

/*===
foobar true true true
value,writable,enumerable,configurable
undefined
===*/

function test() {
    var obj  = { foo: 'foobar' };

    var desc = Reflect.getOwnPropertyDescriptor(obj, 'foo');
    print(desc.value, desc.writable, desc.enumerable, desc.configurable);
    print(Reflect.ownKeys(desc));

    // getOwnPropertyDescriptor() returns undefined for a nonexistent property:
    print(Reflect.getOwnPropertyDescriptor(obj, 'bar'));
}

test();


;__ce.end("foobar true true true\nvalue,writable,enumerable,configurable\nundefined\n");

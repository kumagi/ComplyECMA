/*---
description: duk bi-reflect/test-bi-reflect-ownkeys.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Reflect.ownKeys()
 */

/*===
prop1,prop2
prop2
prop1,prop2
===*/

function test() {
    'use strict';

    var obj = { prop1: 'foo', prop2: 'bar' };

    print(Reflect.ownKeys(obj));

    // Reflect.ownKeys() includes non-enumerable properties, unlike
    // Object.keys().
    Reflect.defineProperty(obj, 'prop1', { enumerable: false });
    print(Object.keys(obj));
    print(Reflect.ownKeys(obj));
}

test();


;__ce.end("prop1,prop2\nprop2\nprop1,prop2\n");

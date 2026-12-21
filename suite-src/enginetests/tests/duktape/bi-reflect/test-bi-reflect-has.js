/*---
description: duk bi-reflect/test-bi-reflect-has.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Reflect.has()
 */

/*===
true
true
false
===*/

function test() {
    // Reflect.has() looks at own as well as inherited properties.
    var proto = { inherited: 'inherited' };
    var obj = Object.create(proto, {
        own: { value: 'own' }
    });
    print(Reflect.has(obj, 'own'));
    print(Reflect.has(obj, 'inherited'));
    print(Reflect.has(obj, 'nonexistent'));
}

test();


;__ce.end("true\ntrue\nfalse\n");

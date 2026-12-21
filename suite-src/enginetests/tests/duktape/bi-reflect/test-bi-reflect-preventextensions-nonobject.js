/*---
description: duk bi-reflect/test-bi-reflect-preventextensions-nonobject.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
TypeError
===*/

// Non-object argument causes a throw.
try {
    Reflect.preventExtensions(123);
} catch (e) {
    print(e.name);
}


;__ce.end("TypeError\n");

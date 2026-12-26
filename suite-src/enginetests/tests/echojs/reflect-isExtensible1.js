/*---
description: echojs reflect-isExtensible1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

function test(l) {
    try {
        console.log(l());
    } catch (e) {
        console.log(e.constructor.name);
    }
}

test(() => Reflect.isExtensible(null));
test(() => Reflect.isExtensible(undefined));

var a = {};

test(() => Reflect.isExtensible(a));
Object.preventExtensions(a);
test(() => Reflect.isExtensible(a));

;__ce.end("TypeError\nTypeError\ntrue\nfalse\n");

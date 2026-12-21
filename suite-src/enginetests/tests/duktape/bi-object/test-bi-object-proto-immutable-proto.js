/*---
description: duk bi-object/test-bi-object-proto-immutable-proto.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  ES2016 added the concept of immutable prototype objects.
 *  There's only one such object so far, Object.prototype.
 */

/*===
null
TypeError
null
TypeError
null
still here
null
===*/

var op = Object.prototype;
print(Object.getPrototypeOf(op));
try {
    Object.setPrototypeOf(op, Object.create(null));
    print('never here');
} catch (e) {
    print(e.name);
}
print(Object.getPrototypeOf(op));
try {
    op.__proto__ = Object.create(null);
    print('never here');
} catch (e) {
    print(e.name);
}
print(Object.getPrototypeOf(op));
try {
    op.__proto__ = null;  // allowed, SameValue match
    print('still here');
} catch (e) {
    print(e.name);
}
print(Object.getPrototypeOf(op));


;__ce.end("null\nTypeError\nnull\nTypeError\nnull\nstill here\nnull\n");

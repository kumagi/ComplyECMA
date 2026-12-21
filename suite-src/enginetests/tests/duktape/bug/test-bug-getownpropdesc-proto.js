/*---
description: duk bug/test-bug-getownpropdesc-proto.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
[object Object]
true
===*/

/* Object.getOwnPropertyDescriptor() should return an object, whose prototype
 * is Object.prototype.  Object.prototype is non-configurable and non-writable,
 * so there is no distinction between current and initial value.
 *
 * Once getOwnPropertyDescriptor() returned an object with null prototype.
 */

var obj = { foo: 1 };
var pd = Object.getOwnPropertyDescriptor(obj, 'foo');

print(Object.getPrototypeOf(pd));
print(Object.getPrototypeOf(pd) === Object.prototype);


;__ce.end("[object Object]\ntrue\n");

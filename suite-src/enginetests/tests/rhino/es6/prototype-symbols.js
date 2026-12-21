/*---
description: rhino es6/prototype-symbols.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
/*
Check for a specific bug in Rhino that makes it impossible to check the attributes
of a Symbol-keyed property on the prototype of a built-in type. For instance, the
Symbol.toStringTag property of various types.
*/
var s = Symbol('testsym1');
assertEquals('Symbol', s[Symbol.toStringTag]);
assertFalse(s.hasOwnProperty(Symbol.toStringTag));
assertFalse(s.propertyIsEnumerable(Symbol.toStringTag));
assertTrue(Symbol.prototype.hasOwnProperty(Symbol.toStringTag));
assertFalse(Symbol.prototype.propertyIsEnumerable(Symbol.toStringTag));

"success";

;__ce.end(undefined);

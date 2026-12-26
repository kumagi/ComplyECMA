/*---
description: lebjs prototype/prototype.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// prototype method
Test.expect(true, "123".includes('2'));

// String prototype
let StringPrototype = Object.getPrototypeOf("123");
Test.expect(Object.getPrototypeOf(""), StringPrototype);
Test.expect(String.prototype, StringPrototype);
Test.expect(String.prototype.includes, "123".includes)
Test.expect(String.prototype.includes, StringPrototype.includes)

// Object prototype
let ObjectPrototype = Object.getPrototypeOf({});
Test.expect(ObjectPrototype, Object.getPrototypeOf(StringPrototype));
Test.expect(Object.prototype, ObjectPrototype)
;__ce.end(undefined);

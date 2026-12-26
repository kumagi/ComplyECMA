/*---
description: libjs builtins/Math/Math.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Math[Symbol.toStringTag]).toBe("Math");
    expect(Math.toString()).toBe("[object Math]");
});

;__ce.end(undefined);

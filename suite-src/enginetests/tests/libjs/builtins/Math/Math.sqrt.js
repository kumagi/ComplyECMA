/*---
description: libjs builtins/Math/Math.sqrt.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Math.sqrt).toHaveLength(1);
    expect(Math.sqrt(9)).toBe(3);
});

;__ce.end(undefined);

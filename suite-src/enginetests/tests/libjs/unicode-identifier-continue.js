/*---
description: libjs unicode-identifier-continue.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    const foo = {
        ำ: 12389,
    };

    expect(foo.ำ).toBe(12389);
});

;__ce.end(undefined);

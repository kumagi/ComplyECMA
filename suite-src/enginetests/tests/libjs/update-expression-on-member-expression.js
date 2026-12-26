/*---
description: libjs update-expression-on-member-expression.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic update expression", () => {
    const o = {};
    o.f = 1;

    expect(o.f++).toBe(1);
    expect(++o.f).toBe(3);
    expect(++o.missing).toBeNaN();
});

;__ce.end(undefined);

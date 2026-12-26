/*---
description: libjs builtins/Date/Date.prototype.getDate.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    let d = new Date();
    expect(d.getDate()).toBe(d.getDate());
    expect(d.getDate()).not.toBeNaN();
    expect(d.getDate()).toBeGreaterThanOrEqual(1);
    expect(d.getDate()).toBeLessThanOrEqual(31);
    expect(new Date(NaN).getDate()).toBe(NaN);
});

;__ce.end(undefined);

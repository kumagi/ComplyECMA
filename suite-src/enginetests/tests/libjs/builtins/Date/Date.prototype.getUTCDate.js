/*---
description: libjs builtins/Date/Date.prototype.getUTCDate.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    let d = new Date();
    expect(d.getUTCDate()).toBe(d.getUTCDate());
    expect(d.getUTCDate()).not.toBeNaN();
    expect(d.getUTCDate()).toBeGreaterThanOrEqual(1);
    expect(d.getUTCDate()).toBeLessThanOrEqual(31);
    expect(new Date(NaN).getUTCDate()).toBe(NaN);
});

;__ce.end(undefined);

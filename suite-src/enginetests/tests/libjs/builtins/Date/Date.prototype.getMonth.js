/*---
description: libjs builtins/Date/Date.prototype.getMonth.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    var d = new Date();
    expect(d.getMonth()).toBe(d.getMonth());
    expect(d.getMonth()).not.toBeNaN();
    expect(d.getMonth()).toBeGreaterThanOrEqual(0);
    expect(d.getMonth()).toBeLessThanOrEqual(11);
    expect(new Date(NaN).getMonth()).toBe(NaN);
});

;__ce.end(undefined);

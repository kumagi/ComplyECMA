/*---
description: libjs builtins/Date/Date.prototype.getUTCDay.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    var d = new Date();
    expect(d.getUTCDay()).toBe(d.getUTCDay());
    expect(d.getUTCDay()).not.toBeNaN();
    expect(d.getUTCDay()).toBeGreaterThanOrEqual(0);
    expect(d.getUTCDay()).toBeLessThanOrEqual(6);
    expect(new Date(NaN).getUTCDay()).toBe(NaN);
});

;__ce.end(undefined);

/*---
description: libjs builtins/Date/Date.prototype.getUTCSeconds.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    var d = new Date();
    expect(d.getUTCSeconds()).toBe(d.getUTCSeconds());
    expect(d.getUTCSeconds()).not.toBeNaN();
    expect(d.getUTCSeconds()).toBeGreaterThanOrEqual(0);
    expect(d.getUTCSeconds()).toBeLessThanOrEqual(59);
    expect(new Date(NaN).getUTCSeconds()).toBe(NaN);
});

;__ce.end(undefined);

/*---
description: libjs builtins/Date/Date.prototype.getUTCMilliseconds.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    var d = new Date();
    expect(d.getUTCMilliseconds()).toBe(d.getUTCMilliseconds());
    expect(d.getUTCMilliseconds()).not.toBeNaN();
    expect(d.getUTCMilliseconds()).toBeGreaterThanOrEqual(0);
    expect(d.getUTCMilliseconds()).toBeLessThanOrEqual(999);
    expect(new Date(NaN).getUTCMilliseconds()).toBe(NaN);
});

;__ce.end(undefined);

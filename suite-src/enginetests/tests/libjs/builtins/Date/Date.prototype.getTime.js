/*---
description: libjs builtins/Date/Date.prototype.getTime.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    var d = new Date();
    expect(d.getTime()).toBe(d.getTime());
    expect(d.getTime()).not.toBeNaN();
    expect(d.getTime()).toBeGreaterThanOrEqual(1580000000000);
    expect(new Date(NaN).getTime()).toBe(NaN);
});

;__ce.end(undefined);

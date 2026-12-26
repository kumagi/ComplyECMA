/*---
description: libjs builtins/Date/Date.now.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    var last = 0;
    for (var i = 0; i < 100; ++i) {
        var now = Date.now();
        expect(now).not.toBeNaN();
        expect(Math.floor(now)).toBe(now);
        expect(now).toBeGreaterThan(1580000000000);
        expect(now).toBeGreaterThanOrEqual(last);
        last = now;
    }
});

;__ce.end(undefined);

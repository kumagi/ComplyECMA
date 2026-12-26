/*---
description: libjs builtins/Date/Date.prototype.setMinutes.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    let d = new Date(2000, 2, 1);

    d.setMinutes(30);
    expect(d.getMinutes()).toBe(30);

    d.setMinutes(30, 50);
    expect(d.getMinutes()).toBe(30);
    expect(d.getSeconds()).toBe(50);

    d.setMinutes(30, 50, 600);
    expect(d.getMinutes()).toBe(30);
    expect(d.getSeconds()).toBe(50);
    expect(d.getMilliseconds()).toBe(600);

    d.setMinutes("");
    expect(d.getMinutes()).toBe(0);

    d.setMinutes("a");
    expect(d.getMinutes()).toBe(NaN);
});

test("invalid date", () => {
    let date = new Date(NaN);
    expect(date.setMinutes(2)).toBeNaN();
    expect(date.getMinutes()).toBeNaN();
});

;__ce.end(undefined);

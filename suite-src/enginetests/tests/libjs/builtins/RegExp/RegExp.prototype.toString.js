/*---
description: libjs builtins/RegExp/RegExp.prototype.toString.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(RegExp.prototype.toString).toHaveLength(0);

    expect(/test/g.toString()).toBe("/test/g");
    expect(RegExp.prototype.toString.call({ source: "test", flags: "g" })).toBe("/test/g");
});

;__ce.end(undefined);

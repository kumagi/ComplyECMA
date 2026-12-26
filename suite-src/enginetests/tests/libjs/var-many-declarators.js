/*---
description: libjs var-many-declarators.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("var statement with many declarators does not hang", () => {
    const count = 50000;
    const names = Array.from({ length: count }, (_, i) => `v${i}`);
    const source = `var ${names.join(",")};`;
    const start = Date.now();
    eval(source);
    expect(Date.now() - start).toBeLessThan(5000);
});

;__ce.end(undefined);

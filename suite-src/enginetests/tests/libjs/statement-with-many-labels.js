/*---
description: libjs statement-with-many-labels.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic support for statement with many labels", () => {
    function foo() {
        a: b: c: for (;;) {
            break b;
        }
        return 1;
    }
    expect(foo()).toBe(1);
});

;__ce.end(undefined);

/*---
description: libjs add-values-to-primitive.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("adding objects", () => {
    expect([] + []).toBe("");
    expect([] + {}).toBe("[object Object]");
    expect({} + {}).toBe("[object Object][object Object]");
    expect({} + []).toBe("[object Object]");
});

;__ce.end(undefined);

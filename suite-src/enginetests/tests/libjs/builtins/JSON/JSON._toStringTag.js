/*---
description: libjs builtins/JSON/JSON.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(JSON[Symbol.toStringTag]).toBe("JSON");
    expect(JSON.toString()).toBe("[object JSON]");
});

;__ce.end(undefined);

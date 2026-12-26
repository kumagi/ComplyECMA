/*---
description: libjs syntax/return-object-with-duplicated-field-names-from-arrow-function.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("returning object with duplicated member names (i) should not throw exception", () => {
    expect(`
const f = (i) => ({
    obj: { a: { x: i }, b: { x: i } },
    g: () => {},
});

f(123);
    `).toEval();
});

;__ce.end(undefined);

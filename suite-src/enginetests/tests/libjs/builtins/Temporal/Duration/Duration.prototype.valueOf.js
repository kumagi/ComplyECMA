/*---
description: libjs builtins/Temporal/Duration/Duration.prototype.valueOf.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("errors", () => {
    test("throws TypeError", () => {
        expect(() => {
            new Temporal.Duration().valueOf();
        }).toThrowWithMessage(TypeError, "Cannot convert Temporal.Duration to a primitive value");
    });
});

;__ce.end(undefined);

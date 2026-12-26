/*---
description: libjs builtins/Temporal/Instant/Instant.prototype.valueOf.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("errors", () => {
    test("throws TypeError", () => {
        expect(() => {
            new Temporal.Instant(0n).valueOf();
        }).toThrowWithMessage(TypeError, "Cannot convert Temporal.Instant to a primitive value");
    });
});

;__ce.end(undefined);

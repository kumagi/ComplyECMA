/*---
description: libjs builtins/Temporal/ZonedDateTime/ZonedDateTime.prototype.valueOf.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("errors", () => {
    test("throws TypeError", () => {
        const timeZone = "UTC";
        expect(() => {
            new Temporal.ZonedDateTime(0n, timeZone).valueOf();
        }).toThrowWithMessage(TypeError, "Cannot convert Temporal.ZonedDateTime to a primitive value");
    });
});

;__ce.end(undefined);

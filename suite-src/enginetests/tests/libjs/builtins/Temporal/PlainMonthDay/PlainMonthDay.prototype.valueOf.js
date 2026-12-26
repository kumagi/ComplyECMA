/*---
description: libjs builtins/Temporal/PlainMonthDay/PlainMonthDay.prototype.valueOf.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("errors", () => {
    test("throws TypeError", () => {
        const plainMonthDay = new Temporal.PlainMonthDay(7, 6);
        expect(() => {
            plainMonthDay.valueOf();
        }).toThrowWithMessage(TypeError, "Cannot convert Temporal.PlainMonthDay to a primitive value");
    });
});

;__ce.end(undefined);

/*---
description: libjs builtins/Temporal/PlainYearMonth/PlainYearMonth.prototype.valueOf.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("errors", () => {
    test("throws TypeError", () => {
        const plainYearMonth = new Temporal.PlainYearMonth(2021, 7);
        expect(() => {
            plainYearMonth.valueOf();
        }).toThrowWithMessage(TypeError, "Cannot convert Temporal.PlainYearMonth to a primitive value");
    });
});

;__ce.end(undefined);

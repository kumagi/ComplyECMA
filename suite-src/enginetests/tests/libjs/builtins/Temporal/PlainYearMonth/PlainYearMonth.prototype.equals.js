/*---
description: libjs builtins/Temporal/PlainYearMonth/PlainYearMonth.prototype.equals.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("correct behavior", () => {
    test("length is 1", () => {
        expect(Temporal.PlainYearMonth.prototype.equals).toHaveLength(1);
    });

    test("basic functionality", () => {
        const firstPlainDateTime = new Temporal.PlainYearMonth(1, 1, "iso8601");
        const secondPlainDateTime = new Temporal.PlainYearMonth(0, 1, "iso8601");
        expect(firstPlainDateTime.equals(firstPlainDateTime)).toBeTrue();
        expect(secondPlainDateTime.equals(secondPlainDateTime)).toBeTrue();
        expect(firstPlainDateTime.equals(secondPlainDateTime)).toBeFalse();
        expect(secondPlainDateTime.equals(firstPlainDateTime)).toBeFalse();
    });
});

;__ce.end(undefined);

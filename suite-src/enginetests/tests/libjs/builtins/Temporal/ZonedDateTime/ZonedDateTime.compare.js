/*---
description: libjs builtins/Temporal/ZonedDateTime/ZonedDateTime.compare.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("correct behavior", () => {
    test("length is 2", () => {
        expect(Temporal.ZonedDateTime.compare).toHaveLength(2);
    });

    test("basic functionality", () => {
        const zonedDateTimeOne = new Temporal.ZonedDateTime(1n, "UTC");
        const zonedDateTimeTwo = new Temporal.ZonedDateTime(2n, "UTC");

        expect(Temporal.ZonedDateTime.compare(zonedDateTimeOne, zonedDateTimeOne)).toBe(0);
        expect(Temporal.ZonedDateTime.compare(zonedDateTimeTwo, zonedDateTimeTwo)).toBe(0);
        expect(Temporal.ZonedDateTime.compare(zonedDateTimeOne, zonedDateTimeTwo)).toBe(-1);
        expect(Temporal.ZonedDateTime.compare(zonedDateTimeTwo, zonedDateTimeOne)).toBe(1);
    });
});

;__ce.end(undefined);

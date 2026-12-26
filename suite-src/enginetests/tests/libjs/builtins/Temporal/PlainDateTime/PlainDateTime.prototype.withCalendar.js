/*---
description: libjs builtins/Temporal/PlainDateTime/PlainDateTime.prototype.withCalendar.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("correct behavior", () => {
    test("length is 1", () => {
        expect(Temporal.PlainDateTime.prototype.withCalendar).toHaveLength(1);
    });

    test("basic functionality", () => {
        const calendar = "gregory";
        const firstPlainDateTime = new Temporal.PlainDateTime(1, 2, 3);
        expect(firstPlainDateTime.calendarId).not.toBe(calendar);
        const secondPlainDateTime = firstPlainDateTime.withCalendar(calendar);
        expect(secondPlainDateTime.calendarId).toBe(calendar);
    });
});

;__ce.end(undefined);

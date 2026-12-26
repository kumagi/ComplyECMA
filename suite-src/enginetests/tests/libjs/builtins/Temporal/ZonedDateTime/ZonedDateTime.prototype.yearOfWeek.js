/*---
description: libjs builtins/Temporal/ZonedDateTime/ZonedDateTime.prototype.yearOfWeek.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("correct behavior", () => {
    test("basic functionality", () => {
        const timeZone = "UTC";
        const zonedDateTime = new Temporal.ZonedDateTime(1672531200000000000n, timeZone);
        expect(zonedDateTime.yearOfWeek).toBe(2022);
    });
});

describe("errors", () => {
    test("this value must be a Temporal.ZonedDateTime object", () => {
        expect(() => {
            Reflect.get(Temporal.ZonedDateTime.prototype, "yearOfWeek", "foo");
        }).toThrowWithMessage(TypeError, "Not an object of type Temporal.ZonedDateTime");
    });
});

;__ce.end(undefined);

/*---
description: libjs builtins/Date/Date.prototype.toTemporalInstant.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("correct behavior", () => {
    test("basic functionality", () => {
        const date = new Date("2021-07-09T01:36:00Z");
        const instant = date.toTemporalInstant();
        expect(instant.epochMilliseconds).toBe(1625794560000);
    });
});

describe("errors", () => {
    test("this value must be a Date object", () => {
        expect(() => {
            Date.prototype.toTemporalInstant.call(123);
        }).toThrowWithMessage(TypeError, "Not an object of type Date");
    });
});

;__ce.end(undefined);

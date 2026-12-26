/*---
description: libjs builtins/Temporal/PlainDateTime/PlainDateTime.prototype.equals.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("correct behavior", () => {
    test("length is 1", () => {
        expect(Temporal.PlainDateTime.prototype.equals).toHaveLength(1);
    });

    test("basic functionality", () => {
        const calendar = "gregory";
        const firstPlainDateTime = new Temporal.PlainDateTime(1, 1, 1, 1, 1, 1, 1, 1, 1, calendar);
        const secondPlainDateTime = new Temporal.PlainDateTime(0, 1, 1, 1, 1, 1, 1, 1, 1, calendar);
        expect(firstPlainDateTime.equals(firstPlainDateTime));
        expect(!firstPlainDateTime.equals(secondPlainDateTime));
    });
});

;__ce.end(undefined);

/*---
description: libjs builtins/Temporal/PlainDate/PlainDate.prototype.equals.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("correct behavior", () => {
    test("length is 1", () => {
        expect(Temporal.PlainDate.prototype.equals).toHaveLength(1);
    });

    test("basic functionality", () => {
        const firstPlainDate = new Temporal.PlainDate(1, 1, 1, "gregory");
        const secondPlainDate = new Temporal.PlainDate(0, 1, 1, "gregory");
        expect(firstPlainDate.equals(firstPlainDate)).toBeTrue();
        expect(firstPlainDate.equals(secondPlainDate)).toBeFalse();
    });
});

;__ce.end(undefined);

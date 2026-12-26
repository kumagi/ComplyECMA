/*---
description: libjs builtins/Temporal/PlainTime/PlainTime.prototype.equals.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("correct behavior", () => {
    test("length is 1", () => {
        expect(Temporal.PlainTime.prototype.equals).toHaveLength(1);
    });

    test("basic functionality", () => {
        const firstPlainTime = new Temporal.PlainTime(1, 1, 1, 1, 1, 1);
        const secondPlainTime = new Temporal.PlainTime(0, 1, 1, 1, 1, 1);
        expect(firstPlainTime.equals(firstPlainTime)).toBeTrue();
        expect(secondPlainTime.equals(secondPlainTime)).toBeTrue();
        expect(secondPlainTime.equals(firstPlainTime)).toBeFalse();
    });
});

;__ce.end(undefined);

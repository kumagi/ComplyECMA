/*---
description: libjs builtins/Temporal/PlainDate/PlainDate.prototype.valueOf.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("errors", () => {
    test("throws TypeError", () => {
        expect(() => {
            new Temporal.PlainDate(2021, 7, 21).valueOf();
        }).toThrowWithMessage(TypeError, "Cannot convert Temporal.PlainDate to a primitive value");
    });
});

;__ce.end(undefined);

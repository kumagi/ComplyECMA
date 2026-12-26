/*---
description: libjs builtins/Temporal/PlainDateTime/PlainDateTime.prototype.valueOf.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("errors", () => {
    test("throws TypeError", () => {
        expect(() => {
            new Temporal.PlainDateTime(2021, 7, 22, 19, 54, 38).valueOf();
        }).toThrowWithMessage(TypeError, "Cannot convert Temporal.PlainDateTime to a primitive value");
    });
});

;__ce.end(undefined);

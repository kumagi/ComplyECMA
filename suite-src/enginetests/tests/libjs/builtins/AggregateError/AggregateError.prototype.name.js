/*---
description: libjs builtins/AggregateError/AggregateError.prototype.name.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("normal behavior", () => {
    test("initial name value is type name", () => {
        expect(AggregateError.prototype.name).toBe("AggregateError");
    });

    test("Error gets name via prototype", () => {
        const error = new AggregateError([]);
        expect(error.hasOwnProperty("name")).toBeFalse();
        expect(error.name).toBe("AggregateError");
        AggregateError.prototype.name = "Foo";
        expect(error.name).toBe("Foo");
    });
});

;__ce.end(undefined);

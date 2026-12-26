/*---
description: libjs builtins/SuppressedError/SuppressedError.prototype.name.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("normal behavior", () => {
    test("initial name value is type name", () => {
        expect(SuppressedError.prototype.name).toBe("SuppressedError");
    });

    test("Error gets name via prototype", () => {
        const error = new SuppressedError([]);
        expect(error.hasOwnProperty("name")).toBeFalse();
        expect(error.name).toBe("SuppressedError");
        SuppressedError.prototype.name = "Foo";
        expect(error.name).toBe("Foo");
    });
});

;__ce.end(undefined);

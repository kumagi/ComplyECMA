/*---
description: libjs builtins/DataView/DataView.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(DataView).toHaveLength(1);
    expect(DataView.name).toBe("DataView");
    expect(DataView.prototype.constructor).toBe(DataView);

    const buffer = new ArrayBuffer();
    expect(new DataView(buffer)).toBeInstanceOf(DataView);
    expect(typeof new DataView(buffer)).toBe("object");
});

test("DataView constructor must be invoked with 'new'", () => {
    expect(() => {
        DataView();
    }).toThrowWithMessage(TypeError, "DataView constructor must be called with 'new'");
});

;__ce.end(undefined);

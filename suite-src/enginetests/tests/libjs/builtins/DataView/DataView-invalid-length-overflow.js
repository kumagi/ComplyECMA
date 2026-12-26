/*---
description: libjs builtins/DataView/DataView-invalid-length-overflow.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("Issue #13451, integer overflow in offset + view_byte_length", () => {
    const arrayBuffer = new ArrayBuffer(1);
    expect(() => {
        new DataView(arrayBuffer, 1, 1024 * 1024 * 1024 * 4 - 1);
    }).toThrowWithMessage(RangeError, "Invalid DataView length");
});

;__ce.end(undefined);

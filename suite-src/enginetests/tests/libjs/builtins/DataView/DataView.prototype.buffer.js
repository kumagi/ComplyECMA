/*---
description: libjs builtins/DataView/DataView.prototype.buffer.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    const buffer = new ArrayBuffer();
    expect(new DataView(buffer).buffer).toBe(buffer);
});

;__ce.end(undefined);

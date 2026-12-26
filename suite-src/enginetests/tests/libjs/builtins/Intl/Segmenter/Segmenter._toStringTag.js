/*---
description: libjs builtins/Intl/Segmenter/Segmenter.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Intl.Segmenter.prototype[Symbol.toStringTag]).toBe("Intl.Segmenter");
});

;__ce.end(undefined);

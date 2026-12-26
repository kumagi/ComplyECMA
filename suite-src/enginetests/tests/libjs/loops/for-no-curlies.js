/*---
description: libjs loops/for-no-curlies.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    let number = 0;
    for (let i = 0; i < 3; ++i) for (let j = 0; j < 3; ++j) number++;
    expect(number).toBe(9);
});

;__ce.end(undefined);

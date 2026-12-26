/*---
description: libjs loops/continue-basic.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    var j = 0;
    for (var i = 0; i < 9; ++i) {
        if (i == 3) {
            continue;
        }
        ++j;
    }
    expect(j).toBe(8);
});

;__ce.end(undefined);

/*---
description: libjs loops/break-basic.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("Toplevel break inside loop", () => {
    var j = 0;
    for (var i = 0; i < 9; ++i) {
        break;
        ++j;
    }
    expect(j).toBe(0);
});

test("break inside sub-blocks", () => {
    var j = 0;
    for (var i = 0; i < 9; ++i) {
        if (j == 4) {
            break;
        }
        ++j;
    }
    expect(j).toBe(4);
});

test("break inside curly sub-blocks", () => {
    var j = 0;
    for (var i = 0; i < 9; ++i) {
        if (j == 4) {
            break;
        }
        ++j;
    }
    expect(j).toBe(4);
});

;__ce.end(undefined);

/*---
description: libjs switch-default-before-case.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("default clause before matching case clause", () => {
    switch (1 + 2) {
        default:
            expect().fail();
            break;
        case 3:
            return;
    }
});

;__ce.end(undefined);

/*---
description: libjs for-loop-per-iteration-env-bug.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("check that codegen doesn't crash", () => {
    function func(x) {
        expect(x()).toBe(0);
    }

    function go() {
        for (let i = 0; ; ) {
            func(() => i);
            break;
        }
    }
});

;__ce.end(undefined);

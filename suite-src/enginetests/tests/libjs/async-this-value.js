/*---
description: libjs async-this-value.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict, async]
---*/
test("this value in async function", () => {
    function X() {
        this.boog = async () => {
            this.f = await null;
        };
    }
    new X().boog();
});

;__ce.end(undefined, $DONE);

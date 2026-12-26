/*---
description: libjs functions/function-strict-mode.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("strict mode does not apply global object to |this|", () => {
    "use strict";
    let functionThis;
    (function () {
        functionThis = this;
    })();
    expect(functionThis).toBeUndefined();
});

;__ce.end(undefined);

/*---
description: libjs functions/function-assignment-in-arguments.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("overwriting this during function call still binds the original", () => {
    let tmp = new Map();
    // prettier-ignore
    tmp.set("", tmp = []);
});

;__ce.end(undefined);

/*---
description: libjs parser-invalid-destructuring-assignment-target.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("Assigning to an invalid destructuring assignment target should fail immediately", () => {
    expect(() => {
        eval("[[function=a{1,}=");
    }).toThrow(SyntaxError);
});

;__ce.end(undefined);

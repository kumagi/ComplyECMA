/*---
description: libjs builtins/JSON/JSON.stringify-exception-in-property-getter.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("Issue #3548, exception in property getter with replacer function", () => {
    const o = {
        get foo() {
            throw Error();
        },
    };
    expect(() => {
        JSON.stringify(o, (_, value) => value);
    }).toThrow(Error);
});

;__ce.end(undefined);

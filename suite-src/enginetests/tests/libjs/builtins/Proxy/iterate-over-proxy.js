/*---
description: libjs builtins/Proxy/iterate-over-proxy.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("iterate over bogus proxy", () => {
    expect(() => {
        let proxy = new Proxy([123], {
            getOwnPropertyDescriptor: function (p) {
                return undefined;
            },
        });

        for (const p in proxy) {
        }
    }).toThrow();
});

;__ce.end(undefined);

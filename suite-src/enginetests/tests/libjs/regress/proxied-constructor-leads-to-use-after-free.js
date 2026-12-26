/*---
description: libjs regress/proxied-constructor-leads-to-use-after-free.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("Proxied constructor should handle argument_buffer reallocation during prototype get()", () => {
    function foo() {}

    let handler = {
        get() {
            // prettier-ignore
            foo(
                // make extra sure we trigger a reallocation
                0x41,  0x41,  0x41,  0x41,  0x41,  0x41,
                0x41,  0x41,  0x41,  0x41,  0x41,  0x41,
                0x41,  0x41,  0x41,  0x41,  0x41,  0x41,
                0x41,  0x41,  0x41,  0x41,  0x41,  0x41,
                0x41,  0x41,  0x41,  0x41,  0x41,  0x41,
                0x41,  0x41,  0x41,  0x41,  0x41,  0x41,
                0x41,  0x41,  0x41,  0x41,  0x41,  0x41,
                0x41,  0x41,  0x41,  0x41,  0x41,  0x41,
                0x41,  0x41,  0x41,  0x41,  0x41,  0x41,
                0x41,  0x41,  0x41,  0x41,  0x41,  0x41
            );

            return null;
        },
    };

    function Construct() {
        // later use dangling pointer
        console.log(arguments);
    }

    let ConstructProxy = new Proxy(Construct, handler);

    new ConstructProxy(0x1);
});

;__ce.end(undefined);

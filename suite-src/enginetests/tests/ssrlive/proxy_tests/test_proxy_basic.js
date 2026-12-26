/*---
description: ssrlive/javascript proxy_tests::test_proxy_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var target = { foo: 42 };
        var handler = {
            get: function(target, prop) {
                if (prop === "foo") {
                    return target[prop] * 2;
                }
                return target[prop];
            }
        };
        var proxy = new Proxy(target, handler);
        checkEval(proxy.foo, "84");
    

;__ce.end(undefined);

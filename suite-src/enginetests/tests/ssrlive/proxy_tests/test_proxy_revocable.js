/*---
description: ssrlive/javascript proxy_tests::test_proxy_revocable
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var target = { foo: 42 };
        var handler = {
            get: function(target, prop) {
                return target[prop];
            }
        };
        var revocable = Proxy.revocable(target, handler);
        var proxy = revocable.proxy;
        var result = proxy.foo;
        revocable.revoke();
        checkEval(result, "42");
    

;__ce.end(undefined);

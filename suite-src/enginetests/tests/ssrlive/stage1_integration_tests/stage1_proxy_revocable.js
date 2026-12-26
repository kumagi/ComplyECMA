/*---
description: ssrlive/javascript stage1_integration_tests::stage1_proxy_revocable
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let target = { foo: 42 };
        let handler = {
            get: function(target, prop) {
                return target[prop];
            }
        };
        let revocable = Proxy.revocable(target, handler);
        let proxy = revocable.proxy;
        let result1 = proxy.foo;
        revocable.revoke();
        let result2 = 'revoked';
        checkEval(result1, "42");
    

;__ce.end(undefined);

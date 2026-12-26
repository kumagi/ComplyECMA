/*---
description: ssrlive/javascript builtin_functions::test_json_stringify_replacer_array_observes_proxy_and_abrupt_length
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let proxyOk = JSON.stringify({a: 1, b: 2}, new Proxy(['b'], {})) === '{"b":2}';

            let abruptLength = false;
            try {
              JSON.stringify(null, new Proxy([], {
                get(_target, key) {
                  if (key === 'length') throw new Error('boom');
                }
              }));
            } catch (e) {
              abruptLength = e.name === 'Error';
            }

            let revoked = Proxy.revocable([], {});
            revoked.revoke();
            let revokedErr = false;
            try {
              JSON.stringify({}, revoked.proxy);
            } catch (e) {
              revokedErr = e.name === 'TypeError';
            }

            checkEval(proxyOk && abruptLength && revokedErr, "true");
        

;__ce.end(undefined);

/*---
description: ssrlive/javascript builtin_functions::test_json_parse_reviver_treats_proxy_wrapped_arrays_as_arrays
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let visitedOther = false;
            const proxy = new Proxy([], {});
            proxy.other = 0;
            JSON.parse('[null, null]', function(name, value) {
              if (name === 'other') visitedOther = true;
              this[1] = proxy;
              return value;
            });
            checkEval(visitedOther === false, "true");
        

;__ce.end(undefined);

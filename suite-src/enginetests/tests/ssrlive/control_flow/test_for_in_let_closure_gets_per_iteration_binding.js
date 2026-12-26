/*---
description: ssrlive/javascript control_flow::test_for_in_let_closure_gets_per_iteration_binding
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function collectKeys(obj) {
                let fns = [];
                for (let key in obj) {
                    fns.push(function () { return key; });
                }
                return fns.map(fn => fn()).join(",");
            }
            checkEval(collectKeys({a: 1, b: 2, c: 3}), "a,b,c");
        

;__ce.end(undefined);

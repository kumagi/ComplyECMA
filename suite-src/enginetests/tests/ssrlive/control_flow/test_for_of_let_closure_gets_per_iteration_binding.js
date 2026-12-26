/*---
description: ssrlive/javascript control_flow::test_for_of_let_closure_gets_per_iteration_binding
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function collectValues(values) {
                let fns = [];
                for (let value of values) {
                    fns.push(function () { return value; });
                }
                return fns.map(fn => fn()).join(",");
            }
            checkEval(collectValues([1, 2, 3]), "1,2,3");
        

;__ce.end(undefined);

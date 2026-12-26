/*---
description: ssrlive/javascript optional_chaining::test_for_update_optional_chaining_triggers_getter_but_short_circuits_index
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let touched = 0;
            let count;
            const obj3 = {
                get a() {
                    count++;
                    return undefined;
                }
            };
            for (count = 0; true; obj3?.a?.[touched++]) {
                if (count > 0) { break; }
            }
            checkEval(count + ',' + touched, "1,0");
        

;__ce.end(undefined);

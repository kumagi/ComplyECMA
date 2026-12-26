/*---
description: ssrlive/javascript functions::test_derived_constructor_retargets_wrapper_prototype
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            class DerivedBoolean extends Boolean {
                constructor(value) {
                    super(value);
                }
            }
            let out = new DerivedBoolean(true);
            checkEval(Object.getPrototypeOf(out) === DerivedBoolean.prototype &&
            out.valueOf() === true, "true");
        

;__ce.end(undefined);

/*---
description: ssrlive/javascript object_literals::test_object_to_string_with_super
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            class Base {
                toString() {
                    return "Base toString";
                }
            }
            class Derived extends Base {}
            let obj = new Derived();
            checkEval(obj.toString(), "Base toString");
        

;__ce.end(undefined);

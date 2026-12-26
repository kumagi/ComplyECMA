/*---
description: ssrlive/javascript class_tests::test_class_getter_super_uses_accessor_home_object
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            class Parent {
              get value() { return 41; }
            }
            class Child extends Parent {
              get value() { return super.value + 1; }
              get ["computed"]() { return super.value + 2; }
            }
            const child = new Child();
            checkEval(child.value === 42 && child.computed === 43, "true");
        

;__ce.end(undefined);

/*---
description: ssrlive/javascript object_literals::test_object_to_string_with_super_2
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            class A {
                toString() {
                    return "A toString";
                }
            }
            class B extends A {
                toString() {
                    return "B " + super.toString();
                }
            }
            let obj = new B();
            checkEval(obj.toString(), "B A toString");
        

;__ce.end(undefined);

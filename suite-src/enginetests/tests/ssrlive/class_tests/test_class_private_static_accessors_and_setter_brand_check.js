/*---
description: ssrlive/javascript class_tests::test_class_private_static_accessors_and_setter_brand_check
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            class C {
              static #value = 42;
              static set value(value) { this.#value = value; }
              static read() { return C.#value; }
            }
            class D extends C {}
            let threw = false;
            try { D.value = 1; } catch (error) { threw = error instanceof TypeError; }
            checkEval(C.read() === 42 && threw, "true");
        

;__ce.end(undefined);

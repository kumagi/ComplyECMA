/*---
description: ssrlive/javascript class_tests::test_super_deep_chain
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            class A { toString() { return "A"; } }
            class B extends A { toString() { return "B " + super.toString(); } }
            class C extends B { toString() { return "C " + super.toString(); } }
            let x = new C();
            checkEval(x.toString(), "C B A");
        

;__ce.end(undefined);

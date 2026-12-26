/*---
description: ssrlive/javascript class_tests::test_super_in_arrow
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            class P { m() { return "P"; } }
            class C extends P { m() { let f = () => super.m(); return f(); } }
            checkEval(new C().m(), "P");
        

;__ce.end(undefined);

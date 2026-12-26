/*---
description: ssrlive/javascript class_tests::test_super_getter_property
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            class P { get value() { return "parent"; } }
            class C extends P { m() { return super.value; } }
            checkEval(new C().m(), "parent");
        

;__ce.end(undefined);

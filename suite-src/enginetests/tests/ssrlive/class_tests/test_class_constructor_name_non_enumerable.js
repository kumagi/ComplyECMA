/*---
description: ssrlive/javascript class_tests::test_class_constructor_name_non_enumerable
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            class C { }
            let d = Object.getOwnPropertyDescriptor(C, 'name');
            checkEval(d.value === 'C' && d.writable === false && d.enumerable === false && d.configurable === true, "true");
        

;__ce.end(undefined);

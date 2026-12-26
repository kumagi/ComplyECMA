/*---
description: ssrlive/javascript generator_super_tests::test_generator_method_super_property
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var obj = { *foo() { return super.toString; } };
        obj.toString = null;
        checkEval(obj.foo().next().value === Object.prototype.toString, "true");
    

;__ce.end(undefined);

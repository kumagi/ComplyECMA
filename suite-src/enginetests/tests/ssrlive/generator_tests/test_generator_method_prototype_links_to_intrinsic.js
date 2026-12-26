/*---
description: ssrlive/javascript generator_tests::test_generator_method_prototype_links_to_intrinsic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var GeneratorPrototype = Object.getPrototypeOf(function* () {}).prototype;
        var method = { *method() {} }.method;
        checkEval(Object.getPrototypeOf(method.prototype) === GeneratorPrototype, "true");
    

;__ce.end(undefined);

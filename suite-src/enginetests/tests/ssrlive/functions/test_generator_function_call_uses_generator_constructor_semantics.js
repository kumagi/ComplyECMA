/*---
description: ssrlive/javascript functions::test_generator_function_call_uses_generator_constructor_semantics
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let GeneratorFunction = Object.getPrototypeOf(function*() {}).constructor;
            let g = GeneratorFunction("yield 1;");
            let iter = g();
            checkEval(Object.getPrototypeOf(g) === GeneratorFunction.prototype &&
            typeof g.prototype === "object" &&
            iter.next().value === 1 &&
            iter.next().done === true, "true");
        

;__ce.end(undefined);

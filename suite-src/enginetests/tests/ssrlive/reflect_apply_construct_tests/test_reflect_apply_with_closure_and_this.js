/*---
description: ssrlive/javascript reflect_apply_construct_tests::test_reflect_apply_with_closure_and_this
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const obj = { x: 10 };
        function add(a, b) { return this.x + a + b; }
        // Use Reflect.apply to call `add` with receiver `obj` and args [1,2]
        let result = Reflect.apply(add, obj, [1, 2]);
        checkEval(result, "13");
    

;__ce.end(undefined);

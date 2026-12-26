/*---
description: ssrlive/javascript function_call_env_edgecases::reflect_apply_binds_this_for_closures
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function f(a, b) { return this.x + a + b; }
        let o = { x: 1 };
        checkEval(Reflect.apply(f, o, [2, 3]), "6");
    

;__ce.end(undefined);

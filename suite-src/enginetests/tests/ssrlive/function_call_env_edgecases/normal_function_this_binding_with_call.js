/*---
description: ssrlive/javascript function_call_env_edgecases::normal_function_this_binding_with_call
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function foo() { return this.x; }
        let o = { x: 99 };
        checkEval(foo.call(o), "99");
    

;__ce.end(undefined);

/*---
description: ssrlive/javascript function_call_env_edgecases::arrow_function_lexical_this
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let o = { x: 42 };
        o.f = function() {
            let a = () => this.x;
            return a();
        };
        checkEval(o.f(), "42");
    

;__ce.end(undefined);

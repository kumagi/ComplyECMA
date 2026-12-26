/*---
description: ssrlive/javascript parser_named_function_expr_more::assigned_generator_named_function_has_name
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval((function(){
            let o = {};
            o.x = function* foo() { yield 1; };
            return o.x.name;
        })(), "foo");
    

;__ce.end(undefined);

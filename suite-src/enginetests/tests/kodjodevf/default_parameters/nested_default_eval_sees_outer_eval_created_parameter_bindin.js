/*---
description: js_interpreter default_parameters::nested_default_eval_sees_outer_eval_created_parameter_bindin
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        checkEval((() => {
          var c = "global";
          var f = function(a = eval("var c = 1"), probe = (d = eval("c")) => d) {
            return [probe(), c];
          };
          return [f().toString(), c].toString();
        })(), "1,1,global");
      

;__ce.end(undefined);

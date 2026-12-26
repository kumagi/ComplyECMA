/*---
description: js_interpreter default_parameters::arrow_parameter_scope_keeps_eval_vars_separate_from_body_var
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        checkEval((() => {
          var c = "global";
          var f = (a = eval("var c = 1"), probe = () => c) => {
            var c = 2;
            return [c, probe()];
          };
          return [f().toString(), c].toString();
        })(), "2,1,global");
      

;__ce.end(undefined);

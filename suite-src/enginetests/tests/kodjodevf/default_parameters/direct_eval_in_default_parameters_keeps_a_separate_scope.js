/*---
description: js_interpreter default_parameters::direct_eval_in_default_parameters_keeps_a_separate_scope
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        checkEval((() => {
          var c = "global";
          var f;

          f = function f(a = eval("var c = 1"), b = c, probe = () => c) {
            return [b, probe(), c];
          };
          var first = f().toString();

          f = function f(a = eval("f")) {
            return a === f;
          };
          return [first, f(), c].toString();
        })(), "1,1,1,true,global");
      

;__ce.end(undefined);

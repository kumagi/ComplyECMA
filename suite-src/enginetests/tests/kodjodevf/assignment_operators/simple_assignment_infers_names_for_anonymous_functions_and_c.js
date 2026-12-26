/*---
description: js_interpreter assignment_operators::simple_assignment_infers_names_for_anonymous_functions_and_c
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var fn;
          var cls;
          var xCls2;

          fn = function() {};
          cls = class {};
          xCls2 = class { static name() {} };

          const fnDesc = Object.getOwnPropertyDescriptor(fn, 'name');
          const clsDesc = Object.getOwnPropertyDescriptor(cls, 'name');

          [
            fn.name,
            fnDesc.value,
            fnDesc.writable,
            fnDesc.enumerable,
            fnDesc.configurable,
            cls.name,
            clsDesc.value,
            clsDesc.writable,
            clsDesc.enumerable,
            clsDesc.configurable,
            xCls2.name === 'xCls2'
          ];
;
          var a = 5;
          var b = 10;
          var sum = (a *= 2) + (b += 3); // (5*2) + (10+3) = 10 + 13 = 23
          checkEval(sum, "23");
        

;__ce.end(undefined);

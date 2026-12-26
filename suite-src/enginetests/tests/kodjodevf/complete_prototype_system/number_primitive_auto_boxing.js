/*---
description: js_interpreter complete_prototype_system::number_primitive_auto_boxing
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var num = 42.567;
          var results = [];
          results.push(num.toString());
          results.push(num.toFixed(2));
          checkEval(results.join('|'), "42.567|42.57");
        

;__ce.end(undefined);

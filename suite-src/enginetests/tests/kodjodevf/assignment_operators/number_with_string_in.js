/*---
description: js_interpreter assignment_operators::number_with_string_in
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var x = 42;
          x += "0";
          checkEval(x, "420");
        

;__ce.end(undefined);

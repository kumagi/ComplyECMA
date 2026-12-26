/*---
description: js_interpreter spread_operator::Spread_string_as_arguments
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function concat(a, b, c) {
            return a + b + c;
          }
          
          checkEval(concat(..."abc"), "abc");
        

;__ce.end(undefined);

/*---
description: js_interpreter spread_in_calls::spread_string_into_function
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function concat(a, b, c) {
          return a + b + c;
        }
        checkEval(concat(...'abc'), "abc");
      

;__ce.end(undefined);

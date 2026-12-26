/*---
description: js_interpreter spread_in_calls::spread_string_with_other_arguments
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function makeString(a, b, c, d, e) {
          return a + b + c + d + e;
        }
        checkEval(makeString('a', ...'bc', 'd', 'e'), "abcde");
      

;__ce.end(undefined);

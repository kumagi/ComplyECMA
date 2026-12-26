/*---
description: js_interpreter tco::TCO_with_comma_sequence_expression_in_tail_position
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
          "use strict";
          var sideEffect = 0;
          function f(n) {
            if (n === 0) return "done";
            return (sideEffect++, f(n - 1));
          }
          var r = f(1000);
          checkEval(r + ":" + sideEffect, "done:1000");
        

;__ce.end(undefined);

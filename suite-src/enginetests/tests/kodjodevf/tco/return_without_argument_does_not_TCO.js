/*---
description: js_interpreter tco::return_without_argument_does_not_TCO
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
          "use strict";
          var count = 0;
          function f(n) {
            if (n === 0) { count++; return; }
            return f(n - 1);
          }
          f(100);
          checkEval(count, "1");
        

;__ce.end(undefined);

/*---
description: js_interpreter assignment_operators::strict_assignment_through_with_uses_the_initially_resolved_b
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
            var scope = { x: 1 };
            with (scope) {
              (function() {
                'use strict';
                x = (delete scope.x, 2);
              })();
            }

            [scope.x, typeof x];
;
          var x = 10, y = 20, z = 30;
          x += 5;
          y += 5;
          z += 5;
          checkEval(x + y + z, "75");
        

;__ce.end(undefined);

/*---
description: js_interpreter exceptions_complete::exception_propagation_through_multiple_levels
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            function level3() {
              throw "deep error";
            }
            
            function level2() {
              return level3();
            }
            
            function level1() {
              try {
                return level2();
              } catch (e) {
                return "caught: " + e;
              }
            }
            
            return level1();
          })(), "caught: deep error");
        

;__ce.end(undefined);

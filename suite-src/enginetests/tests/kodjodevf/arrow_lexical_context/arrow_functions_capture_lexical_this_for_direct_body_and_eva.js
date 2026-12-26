/*---
description: js_interpreter arrow_lexical_context::arrow_functions_capture_lexical_this_for_direct_body_and_eva
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
        "use strict";
        function outer() {
          const direct = () => this;
          const viaEval = () => eval("this");
          return [direct(), viaEval()];
        }
        checkEval(outer.call("this_val"), "this_val,this_val");
      

;__ce.end(undefined);

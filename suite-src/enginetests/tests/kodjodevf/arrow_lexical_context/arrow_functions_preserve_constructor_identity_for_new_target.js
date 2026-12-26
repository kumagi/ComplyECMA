/*---
description: js_interpreter arrow_lexical_context::arrow_functions_preserve_constructor_identity_for_new_target
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
        "use strict";
        function F() {
          return (() => eval("new.target"))();
        }
        checkEval(new F() === F, "true");
      

;__ce.end(undefined);

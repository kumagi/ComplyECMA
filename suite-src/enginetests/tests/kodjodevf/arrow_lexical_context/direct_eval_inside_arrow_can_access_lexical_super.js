/*---
description: js_interpreter arrow_lexical_context::direct_eval_inside_arrow_can_access_lexical_super
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
        "use strict";
        const base = { f() { return this; } };
        const derived = {
          f() {
            return (() => eval("super.f()"))();
          }
        };
        derived.__proto__ = base;
        checkEval(derived.f() === derived, "true");
      

;__ce.end(undefined);

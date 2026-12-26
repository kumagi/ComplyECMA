/*---
description: js_interpreter class_new_features::named_class_expression_keeps_its_inner_binding
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var E1 = class E {
          static F() {
            return E;
          }
        };
        checkEval(E1 === E1.F(), "true");
      

;__ce.end(undefined);

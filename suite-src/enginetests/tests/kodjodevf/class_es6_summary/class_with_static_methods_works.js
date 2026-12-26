/*---
description: js_interpreter class_es6_summary::class_with_static_methods_works
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class StaticClass {
          static getStaticValue() {
            return "static method result";
          }
        }
        
        checkEval(StaticClass.getStaticValue(), "static method result");
      

;__ce.end(undefined);

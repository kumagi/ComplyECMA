/*---
description: js_interpreter class_getters_setters::Class_static_getter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class TestClass {
          static get pi() {
            return 3.14;
          }
        }

        checkEval(TestClass.pi, "3.14");
      

;__ce.end(undefined);

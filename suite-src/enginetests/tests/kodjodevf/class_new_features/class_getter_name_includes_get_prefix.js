/*---
description: js_interpreter class_new_features::class_getter_name_includes_get_prefix
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class C {
          get y() {
            return 12;
          }
        }

        checkEval(Object.getOwnPropertyDescriptor(C.prototype, 'y').get.name, "get y");
      

;__ce.end(undefined);

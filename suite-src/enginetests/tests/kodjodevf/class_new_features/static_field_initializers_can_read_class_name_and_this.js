/*---
description: js_interpreter class_new_features::static_field_initializers_can_read_class_name_and_this
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class S {
          static x = 42;
          static y = S.x;
          static z = this.x;
        }

        checkEval([S.x, S.y, S.z].join(':'), "42:42:42");
      

;__ce.end(undefined);

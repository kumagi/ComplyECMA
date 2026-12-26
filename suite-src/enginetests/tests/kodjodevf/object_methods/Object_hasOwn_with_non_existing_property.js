/*---
description: js_interpreter object_methods::Object_hasOwn_with_non_existing_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {a: 1};
          checkEval(Object.hasOwn(obj, 'b'), "false");
        

;__ce.end(undefined);

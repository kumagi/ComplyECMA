/*---
description: js_interpreter es2022_complete::does_not_have_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { a: 1 };
          checkEval(Object.hasOwn(obj, 'b'), "false");
        

;__ce.end(undefined);

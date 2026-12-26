/*---
description: js_interpreter es2022_complete::has_own_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { a: 1, b: 2 };
          checkEval(Object.hasOwn(obj, 'a'), "true");
        

;__ce.end(undefined);

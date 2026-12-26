/*---
description: js_interpreter es2022_complete::safer_than_hasOwnProperty
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { hasOwnProperty: 'not a function' };
          obj.a = 1;
          checkEval(Object.hasOwn(obj, 'a'), "true");
        

;__ce.end(undefined);

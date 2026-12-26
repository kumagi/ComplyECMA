/*---
description: js_interpreter es2022_complete::String_at_with_Array_at
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = ['hello', 'world'];
          const str = arr.at(-1);
          checkEval(str.at(-1), "d");
        

;__ce.end(undefined);

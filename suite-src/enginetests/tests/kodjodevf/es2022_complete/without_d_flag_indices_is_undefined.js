/*---
description: js_interpreter es2022_complete::without_d_flag_indices_is_undefined
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const match = /abc/.exec('xyzabcdef');
          checkEval(typeof match.indices, "undefined");
        

;__ce.end(undefined);

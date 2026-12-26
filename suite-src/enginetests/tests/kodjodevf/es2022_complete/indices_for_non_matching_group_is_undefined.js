/*---
description: js_interpreter es2022_complete::indices_for_non_matching_group_is_undefined
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const match = /(a)|(b)/d.exec('a');
          checkEval(typeof match.indices[2], "undefined");
        

;__ce.end(undefined);

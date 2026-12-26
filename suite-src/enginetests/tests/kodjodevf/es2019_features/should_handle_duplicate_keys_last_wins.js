/*---
description: js_interpreter es2019_features::should_handle_duplicate_keys_last_wins
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const entries = [['a', 1], ['a', 2], ['a', 3]];
          const obj = Object.fromEntries(entries);
          checkEval(obj.a, "3");
        

;__ce.end(undefined);

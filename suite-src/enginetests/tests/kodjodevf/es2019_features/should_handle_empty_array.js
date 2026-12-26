/*---
description: js_interpreter es2019_features::should_handle_empty_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = Object.fromEntries([]);
          checkEval(JSON.stringify(obj), "{}");
        

;__ce.end(undefined);

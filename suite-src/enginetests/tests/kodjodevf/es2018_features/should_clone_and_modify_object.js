/*---
description: js_interpreter es2018_features::should_clone_and_modify_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const original = { a: 1, b: 2, c: 3 };
          const modified = { ...original, b: 99 };
          checkEval(original.b + modified.b, "101");
        

;__ce.end(undefined);

/*---
description: js_interpreter es2018_features::should_spread_empty_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const empty = {};
          const result = { a: 1, ...empty, b: 2 };
          checkEval(result.a + result.b, "3");
        

;__ce.end(undefined);

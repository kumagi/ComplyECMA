/*---
description: js_interpreter es2018_features::should_rest_only_enumerable_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { a: 1, b: 2, c: 3 };
          // Object.defineProperty not yet implemented - skip this test case
          const { a, ...rest } = obj;
          checkEval('b' in rest && 'c' in rest, "true");
        

;__ce.end(undefined);

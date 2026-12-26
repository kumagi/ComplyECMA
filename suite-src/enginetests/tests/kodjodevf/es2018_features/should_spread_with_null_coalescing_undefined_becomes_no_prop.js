/*---
description: js_interpreter es2018_features::should_spread_with_null_coalescing_undefined_becomes_no_prop
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { a: 1, b: undefined };
          const copy = { ...obj };
          'b' in copy;
;
          const target = { a: 1 };
          const source = { b: 2 };
          const result1 = { ...target, ...source };
          const result2 = Object.assign({}, target, source);
          checkEval(result1.a === result2.a && result1.b === result2.b, "true");
        

;__ce.end(undefined);

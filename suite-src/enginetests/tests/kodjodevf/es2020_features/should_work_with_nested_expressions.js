/*---
description: js_interpreter es2020_features::should_work_with_nested_expressions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const a = null;
          const b = undefined;
          const result = (a ?? b) ?? 'default';
          checkEval(result, "default");
        

;__ce.end(undefined);

/*---
description: js_interpreter es2020_features::should_work_with_nested_optional_chaining
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { user: { name: 'Alice' } };
          const value = obj?.user?.name;
          checkEval(value, "Alice");
        

;__ce.end(undefined);

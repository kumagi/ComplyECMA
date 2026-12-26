/*---
description: js_interpreter es2020_features::should_allow_setting_global_variables
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          globalThis.foo = 'bar';
          checkEval(foo, "bar");
        

;__ce.end(undefined);

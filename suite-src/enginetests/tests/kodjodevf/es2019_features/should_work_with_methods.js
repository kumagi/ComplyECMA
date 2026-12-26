/*---
description: js_interpreter es2019_features::should_work_with_methods
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {
          method() { return 42; }
        };
        const str = obj.method.toString();
        checkEval(str.includes('method') && str.includes('42'), "true");
      

;__ce.end(undefined);

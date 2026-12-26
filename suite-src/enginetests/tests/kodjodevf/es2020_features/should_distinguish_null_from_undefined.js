/*---
description: js_interpreter es2020_features::should_distinguish_null_from_undefined
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj1 = null;
          const obj2 = undefined;
          const val1 = obj1?.prop;
          const val2 = obj2?.prop;
          checkEval(val1 === val2, "true");
        

;__ce.end(undefined);

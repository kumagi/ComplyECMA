/*---
description: js_interpreter es2020_features::should_be_same_as_global_scope
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var myGlobal = 123;
          checkEval(globalThis.myGlobal === myGlobal, "true");
        

;__ce.end(undefined);

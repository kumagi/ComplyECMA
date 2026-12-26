/*---
description: js_interpreter es2020_features::should_work_in_nested_scopes
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          globalThis.outer = 'outside';
          function test() {
            return globalThis.outer;
          }
          checkEval(test(), "outside");
        

;__ce.end(undefined);

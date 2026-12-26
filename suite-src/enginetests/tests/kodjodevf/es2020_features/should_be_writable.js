/*---
description: js_interpreter es2020_features::should_be_writable
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const original = globalThis;
          globalThis.newProp = 'test';
          checkEval(original.newProp, "test");
        

;__ce.end(undefined);

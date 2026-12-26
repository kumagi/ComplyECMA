/*---
description: js_interpreter es2019_features::should_remove_leading_whitespace
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const str = '   hello';
          checkEval(str.trimStart(), "hello");
        

;__ce.end(undefined);

/*---
description: js_interpreter es2019_features::should_remove_leading_tabs_and_newlines
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const str = '\t\n  hello';
          checkEval(str.trimStart(), "hello");
        

;__ce.end(undefined);

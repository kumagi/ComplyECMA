/*---
description: js_interpreter es2019_features::should_remove_trailing_tabs_and_newlines
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const str = 'hello\t\n  ';
          checkEval(str.trimEnd(), "hello");
        

;__ce.end(undefined);

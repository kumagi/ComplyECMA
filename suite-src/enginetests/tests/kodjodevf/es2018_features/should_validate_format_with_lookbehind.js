/*---
description: js_interpreter es2018_features::should_validate_format_with_lookbehind
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<=id:)\d{4}/;
          checkEval(regex.test('id:1234'), "true");
        

;__ce.end(undefined);

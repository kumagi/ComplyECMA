/*---
description: js_interpreter es2018_features::should_use_lookbehind_with_global_flag
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<=\$)\d+/g;
          const matches = '$10 and $20'.match(regex);
          checkEval(matches ? matches.length : 0, "2");
        

;__ce.end(undefined);

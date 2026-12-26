/*---
description: js_interpreter es2018_features::should_use_lookbehind_with_capture_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<=\$)(\d+)/;
          const match = regex.exec('$100');
          checkEval(match ? match[1] : null, "100");
        

;__ce.end(undefined);

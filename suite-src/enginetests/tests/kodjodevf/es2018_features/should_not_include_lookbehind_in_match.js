/*---
description: js_interpreter es2018_features::should_not_include_lookbehind_in_match
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<=\$)\d+/;
          const match = regex.exec('$100');
          checkEval(match[0], "100");
        

;__ce.end(undefined);

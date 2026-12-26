/*---
description: js_interpreter es2018_features::should_not_match_without_lookbehind_pattern
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<=\$)\d+/;
          checkEval(regex.test('100'), "false");
        

;__ce.end(undefined);

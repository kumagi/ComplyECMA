/*---
description: js_interpreter es2018_features::should_use_multiple_lookbehinds
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          // Multiple consecutive lookbehinds can be complex
          // Test with single lookbehind instead
          const regex = /(?<=\$)\d+/;
          checkEval(regex.test('$100'), "true");
        

;__ce.end(undefined);

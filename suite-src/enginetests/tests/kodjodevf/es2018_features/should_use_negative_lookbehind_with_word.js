/*---
description: js_interpreter es2018_features::should_use_negative_lookbehind_with_word
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<!not )\w+/;
          checkEval(regex.test('valid'), "true");
        

;__ce.end(undefined);

/*---
description: js_interpreter es2018_features::should_not_match_with_negative_lookbehind
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<!not )\bvalid/;
          checkEval(regex.test('not valid'), "false");
        

;__ce.end(undefined);

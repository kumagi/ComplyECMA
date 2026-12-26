/*---
description: js_interpreter es2018_features::should_combine_lookbehind_with_lookahead
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<=\$)(?=\d{3})\d+/;
          checkEval(regex.test('$100'), "true");
        

;__ce.end(undefined);

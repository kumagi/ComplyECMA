/*---
description: js_interpreter es2018_features::should_use_lookbehind_with_word_boundary
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<=\bprice:)\d+/;
          checkEval(regex.test('price:100'), "true");
        

;__ce.end(undefined);

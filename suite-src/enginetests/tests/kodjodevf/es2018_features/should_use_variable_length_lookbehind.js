/*---
description: js_interpreter es2018_features::should_use_variable_length_lookbehind
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<=\w+)\d+/;
          checkEval(regex.test('price100'), "true");
        

;__ce.end(undefined);

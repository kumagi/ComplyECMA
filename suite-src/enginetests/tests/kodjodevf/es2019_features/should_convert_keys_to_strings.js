/*---
description: js_interpreter es2019_features::should_convert_keys_to_strings
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const entries = [[1, 'one'], [2, 'two'], [true, 'yes']];
          const obj = Object.fromEntries(entries);
          checkEval(obj[1] + ',' + obj[2] + ',' + obj['true'], "one,two,yes");
        

;__ce.end(undefined);

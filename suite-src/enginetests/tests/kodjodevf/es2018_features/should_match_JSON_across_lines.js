/*---
description: js_interpreter es2018_features::should_match_JSON_across_lines
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const json = '{\n  "key": "value"\n}';
          const regex = /\{.*\}/s;
          checkEval(regex.test(json), "true");
        

;__ce.end(undefined);

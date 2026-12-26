/*---
description: js_interpreter es2018_features::should_match_multiline_text_with_dotAll
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const text = 'line1\nline2\nline3';
          const regex = /line1.+line3/s;
          checkEval(regex.test(text), "true");
        

;__ce.end(undefined);

/*---
description: js_interpreter es2018_features::should_extract_content_between_markers
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const text = 'START\nline1\nline2\nEND';
          const regex = /START(.*)END/s;
          const match = text.match(regex);
          checkEval(match ? match[1].includes('line1') : false, "true");
        

;__ce.end(undefined);

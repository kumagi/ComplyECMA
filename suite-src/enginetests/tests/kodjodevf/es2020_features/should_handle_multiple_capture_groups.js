/*---
description: js_interpreter es2020_features::should_handle_multiple_capture_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const str = 'John:30 Jane:25';
          const regex = /(\w+):(\d+)/g;
          const matches = [...str.matchAll(regex)];
          checkEval(matches[0][1] + ',' + matches[0][2], "John,30");
        

;__ce.end(undefined);

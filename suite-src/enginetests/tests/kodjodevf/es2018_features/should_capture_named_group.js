/*---
description: js_interpreter es2018_features::should_capture_named_group
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /(?<year>\d{4})/;
          const match = regex.exec('2023');
          checkEval(match.groups.year, "2023");
        

;__ce.end(undefined);

/*---
description: js_interpreter es2018_features::should_capture_multiple_named_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/;
          const match = regex.exec('2023-10-15');
          checkEval(match.groups.year + '-' + match.groups.month, "2023-10");
        

;__ce.end(undefined);

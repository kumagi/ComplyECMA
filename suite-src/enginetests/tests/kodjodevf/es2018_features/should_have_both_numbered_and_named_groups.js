/*---
description: js_interpreter es2018_features::should_have_both_numbered_and_named_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /(\d{4})-(?<month>\d{2})/;
          const match = regex.exec('2023-10');
          checkEval(match[1] + ',' + match.groups.month, "2023,10");
        

;__ce.end(undefined);

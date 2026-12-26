/*---
description: js_interpreter es2018_check::should_support_named_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<year>\d{4})-(?<month>\d{2})/;
          const match = regex.exec('2023-10');
          checkEval(match ? match.groups.year : null, "2023");
        

;__ce.end(undefined);

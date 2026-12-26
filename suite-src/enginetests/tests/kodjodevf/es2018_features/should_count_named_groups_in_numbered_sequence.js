/*---
description: js_interpreter es2018_features::should_count_named_groups_in_numbered_sequence
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /(?<year>\d{4})-(\d{2})-(?<day>\d{2})/;
          const match = regex.exec('2023-10-15');
          checkEval(match[1] + ',' + match[2] + ',' + match[3], "2023,10,15");
        

;__ce.end(undefined);

/*---
description: js_interpreter es2018_features::should_use_named_groups_in_String_prototype_match
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /(?<year>\d{4})/;
          const match = '2023'.match(regex);
          checkEval(match.groups.year, "2023");
        

;__ce.end(undefined);

/*---
description: js_interpreter es2018_features::should_use_nested_groups_with_names
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /(?<outer>(?<inner>\d+))/;
          const match = regex.exec('123');
          checkEval(match.groups.outer, "123");
        

;__ce.end(undefined);

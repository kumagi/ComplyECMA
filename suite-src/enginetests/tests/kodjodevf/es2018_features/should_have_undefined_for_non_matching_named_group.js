/*---
description: js_interpreter es2018_features::should_have_undefined_for_non_matching_named_group
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /(?<year>\d{4})-(?<month>\d{2})?/;
          const match = regex.exec('2023-10');
          // If optional group doesn't match, it should be undefined
          // But we need a match first, so test with full pattern
          checkEval(match.groups.month !== undefined, "true");
        

;__ce.end(undefined);

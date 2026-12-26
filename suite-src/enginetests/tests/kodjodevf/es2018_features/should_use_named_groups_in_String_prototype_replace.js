/*---
description: js_interpreter es2018_features::should_use_named_groups_in_String_prototype_replace
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<year>\d{4})-(?<month>\d{2})/;
          // ES2018: $<name> syntax for named group replacement
          const result = '2023-10'.replace(regex, '$<month>/$<year>');
          checkEval(result, "10/2023");
        

;__ce.end(undefined);

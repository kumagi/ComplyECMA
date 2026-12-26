/*---
description: js_interpreter es2018_features::should_use_named_groups_in_replace_with_function
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /(?<firstName>\w+) (?<lastName>\w+)/;
          // ES2018: Replace callback with groups parameter
          const result = 'John Doe'.replace(regex, function(match, p1, p2, offset, string, groups) {
            return groups.lastName + ', ' + groups.firstName;
          });
          checkEval(result, "Doe, John");
        

;__ce.end(undefined);

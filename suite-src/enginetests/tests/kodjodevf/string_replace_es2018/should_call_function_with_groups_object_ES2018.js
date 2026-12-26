/*---
description: js_interpreter string_replace_es2018::should_call_function_with_groups_object_ES2018
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const regex = /(?<firstName>\w+) (?<lastName>\w+)/;
        const result = 'John Doe'.replace(regex, function(match, p1, p2, offset, string, groups) {
          return groups.lastName + ', ' + groups.firstName;
        });
        checkEval(result, "Doe, John");
      

;__ce.end(undefined);

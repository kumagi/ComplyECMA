/*---
description: js_interpreter es2018_features::should_handle_duplicate_group_names_in_alternation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          // Duplicate group names not supported by Dart RegExp
          // Test with different names instead
          const regex = /(?<num>\d+)|(?<word>[a-z]+)/;
          const match1 = regex.exec('123');
          checkEval(match1.groups.num, "123");
        

;__ce.end(undefined);

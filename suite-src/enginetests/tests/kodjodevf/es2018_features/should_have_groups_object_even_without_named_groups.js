/*---
description: js_interpreter es2018_features::should_have_groups_object_even_without_named_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /(\d{4})/;
          const match = regex.exec('2023');
          checkEval(typeof match.groups, "undefined");
        

;__ce.end(undefined);

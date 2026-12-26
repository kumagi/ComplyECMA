/*---
description: js_interpreter json_formal::should_handle_complex_nested_structures
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var complex = {
            users: [
              {name: "John", scores: [85, 90, 78]},
              {name: "Jane", scores: [92, 88, 95]}
            ],
            meta: {
              count: 2,
              average: 86.5
            }
          };
          var restored = JSON.parse(JSON.stringify(complex));
          checkEval(restored.users[1].scores[2] + restored.meta.average, "181.5");
        

;__ce.end(undefined);

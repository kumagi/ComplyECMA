/*---
description: js_interpreter json_compatibility::should_handle_nested_structures_deeply
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var deep = {
            level1: {
              level2: {
                level3: {
                  level4: {
                    value: "deep"
                  }
                }
              }
            }
          };
          var restored = JSON.parse(JSON.stringify(deep));
          checkEval(restored.level1.level2.level3.level4.value, "deep");
        

;__ce.end(undefined);

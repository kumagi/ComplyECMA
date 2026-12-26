/*---
description: js_interpreter array_includes::should_check_for_duplicate_before_adding
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const tags = ["javascript", "programming"];
          const newTag = "javascript";
          let added = false;
          
          if (!tags.includes(newTag)) {
            tags.push(newTag);
            added = true;
          }
          
          checkEval(added, "false");
        

;__ce.end(undefined);

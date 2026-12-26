/*---
description: js_interpreter es2023_features::should_work_with_objects
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const users = [
          {id: 1, name: 'Alice', active: true},
          {id: 2, name: 'Bob', active: false},
          {id: 3, name: 'Charlie', active: true}
        ];
        const lastActive = users.findLast(u => u.active);
        checkEval(lastActive.name, "Charlie");
      

;__ce.end(undefined);

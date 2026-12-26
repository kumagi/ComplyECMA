/*---
description: js_interpreter object_destructuring_shorthand::should_handle_shorthand_in_array_of_objects
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const items = [
          {x: 1, y: 2},
          {x: 3, y: 4},
          {x: 5, y: 6}
        ];
        
        const sum = items.reduce((acc, {x, y}) => acc + x + y, 0);
        checkEval(sum, "21");
      

;__ce.end(undefined);

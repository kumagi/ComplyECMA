/*---
description: js_interpreter es2023_features::should_sort_objects_by_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const users = [
          {name: 'Charlie', age: 30},
          {name: 'Alice', age: 25},
          {name: 'Bob', age: 35}
        ];
        const sorted = users.toSorted((a, b) => a.age - b.age);
        checkEval(JSON.stringify(sorted.map(u => u.name)), "[\"Alice\",\"Charlie\",\"Bob\"]");
      

;__ce.end(undefined);

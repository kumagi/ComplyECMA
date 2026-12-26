/*---
description: js_interpreter destructuring_complete::should_support_nested_object_destructuring
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const data = {user: {name: 'Alice', age: 30}};
          const {user: {name, age}} = data;
          checkEval(name + ' is ' + age, "Alice is 30");
        

;__ce.end(undefined);

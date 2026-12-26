/*---
description: js_interpreter object_destructuring_shorthand::should_handle_multiple_levels_of_nested_shorthand
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const data = {
          user: {
            profile: {
              name: 'Alice',
              age: 30
            }
          }
        };
        
        const {user: {profile: {name, age}}} = data;
        checkEval(name + ' is ' + age + ' years old', "Alice is 30 years old");
      

;__ce.end(undefined);

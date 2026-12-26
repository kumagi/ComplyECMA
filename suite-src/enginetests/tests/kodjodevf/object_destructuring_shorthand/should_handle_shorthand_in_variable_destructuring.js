/*---
description: js_interpreter object_destructuring_shorthand::should_handle_shorthand_in_variable_destructuring
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {name: 'Alice', age: 30};
        const {name, age} = obj;
        checkEval(name + ' is ' + age, "Alice is 30");
      

;__ce.end(undefined);

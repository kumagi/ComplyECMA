/*---
description: js_interpreter object_destructuring_shorthand::should_handle_shorthand_in_function_parameters_with_defaults
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function greet({name = 'Guest', greeting = 'Hello'}) {
          return greeting + ', ' + name + '!';
        }
        
        checkEval(greet({name: 'Alice'}) + ' | ' + greet({greeting: 'Hi'}), "Hello, Alice! | Hi, Guest!");
      

;__ce.end(undefined);

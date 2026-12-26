/*---
description: js_interpreter spread_in_calls::spread_with_rest_and_default_parameters
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function greet(greeting = 'Hello', ...names) {
          return greeting + ' ' + names.join(' and ');
        }
        const people = ['Alice', 'Bob'];
        checkEval(greet('Hi', ...people), "Hi Alice and Bob");
      

;__ce.end(undefined);

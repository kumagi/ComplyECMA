/*---
description: js_interpreter spread_in_calls::multiple_spreads_of_same_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function concat(...args) {
          return args.join('');
        }
        const arr = ['a', 'b'];
        checkEval(concat(...arr, ...arr, ...arr), "ababab");
      

;__ce.end(undefined);

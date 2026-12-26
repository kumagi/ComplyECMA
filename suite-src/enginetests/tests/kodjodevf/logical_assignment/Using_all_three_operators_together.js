/*---
description: js_interpreter logical_assignment::Using_all_three_operators_together
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const data = {
            value: undefined,
            count: 0,
            enabled: true
          };
          
          data.value ??= 'default';  // undefined -> 'default'
          data.count ||= 1;           // 0 (falsy) -> 1
          data.enabled &&= false;     // true (truthy) -> false
          
          checkEval([data.value, data.count, data.enabled], "default,1,false");
        

;__ce.end(undefined);

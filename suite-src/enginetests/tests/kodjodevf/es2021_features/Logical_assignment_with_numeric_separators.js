/*---
description: js_interpreter es2021_features::Logical_assignment_with_numeric_separators
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let budget = 0;
        budget ||= 100_000;
        
        let spent = 50_000;
        let remaining = budget - spent;
        checkEval(remaining, "50000");
      

;__ce.end(undefined);

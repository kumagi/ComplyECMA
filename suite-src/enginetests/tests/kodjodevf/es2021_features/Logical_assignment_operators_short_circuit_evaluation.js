/*---
description: js_interpreter es2021_features::Logical_assignment_operators_short_circuit_evaluation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let count = 0;
        function increment() { count++; return 10; }
        
        let a = 0;
        a &&= increment(); // Should not call increment because a is falsy
        
        let b = 1;
        b ||= increment(); // Should not call increment because b is truthy
        
        let c = null;
        c ??= increment(); // Should call increment because c is nullish
        
        checkEval(count, "1"); // Should be 1
      

;__ce.end(undefined);

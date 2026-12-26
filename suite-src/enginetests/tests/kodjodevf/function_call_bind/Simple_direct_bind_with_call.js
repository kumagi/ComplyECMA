/*---
description: js_interpreter function_call_bind::Simple_direct_bind_with_call
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function add(a, b) { return a + b; }
        var add5 = add.bind(null, 5);
        checkEval(add5(3), "8");
      

;__ce.end(undefined);

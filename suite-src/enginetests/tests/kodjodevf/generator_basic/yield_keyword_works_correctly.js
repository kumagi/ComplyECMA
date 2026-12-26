/*---
description: js_interpreter generator_basic::yield_keyword_works_correctly
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function* gen() {
          yield 1;
        }
        
        var g = gen();
        var result = g.next();
        checkEval(result.done, "false");
      

;__ce.end(undefined);

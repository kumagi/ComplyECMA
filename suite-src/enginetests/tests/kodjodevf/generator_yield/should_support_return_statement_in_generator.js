/*---
description: js_interpreter generator_yield::should_support_return_statement_in_generator
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function* genReturn1() {
          yield 1;
          return 42;
          yield 2; // unreachable
        }
        
        const gRet1 = genReturn1();
        const a = gRet1.next();
        a.value;
;
        function* genReturn2() {
          yield 1;
          return 42;
          yield 2; // unreachable
        }
        
        const gRet2 = genReturn2();
        gRet2.next();
        const b = gRet2.next();
        checkEval(b.value, "42");
      

;__ce.end(undefined);

/*---
description: js_interpreter async_arrow_function::ASI_after_newline_separated_arrow_function_expressions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval([
          typeof eval("() => {}\n() => {}"),
          eval("() => {}\n+1"),
          typeof eval("x => {}\n() => {}"),
          typeof eval("async () => {}\n() => {}"),
          typeof eval("async x => {}\n() => {}")
        ].toString(), "function,1,function,function,function");
      

;__ce.end(undefined);

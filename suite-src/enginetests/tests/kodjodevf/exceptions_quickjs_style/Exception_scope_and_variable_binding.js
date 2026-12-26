/*---
description: js_interpreter exceptions_quickjs_style::Exception_scope_and_variable_binding
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        checkEval((function() {
          let outer = "outer";
          let results = [];
          
          try {
            throw { type: "TestError", outer: outer };
          } catch (e) {
            results.push(e.type);
            results.push(e.outer);
            
            // Variable 'e' est locale au catch block
            let e2 = "local";
            results.push(e2);
          }
          
          results.push(outer); // outer est toujours accessible
          return results.join(",");
        })(), "TestError,outer,local,outer");
      

;__ce.end(undefined);

/*---
description: js_interpreter complete_prototype_system::includes_startsWith_endsWith
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var str = "hello world";
          var results = [];
          results.push(str.includes("world"));
          results.push(str.startsWith("hello"));
          results.push(str.endsWith("world"));
          checkEval(results.join(','), "true,true,true");
        

;__ce.end(undefined);

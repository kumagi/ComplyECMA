/*---
description: js_interpreter complete_prototype_system::Object_create_with_null_prototype
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var obj = Object.create(null);
          obj.x = 42;
          var results = [];
          results.push(obj.x);
          results.push(obj.toString === undefined);
          results.push(obj.hasOwnProperty === undefined);
          checkEval(results.join(','), "42,true,true");
        

;__ce.end(undefined);

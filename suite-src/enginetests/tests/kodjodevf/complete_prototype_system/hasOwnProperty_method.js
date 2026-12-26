/*---
description: js_interpreter complete_prototype_system::hasOwnProperty_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var obj = {x: 10, y: 20};
          var results = [];
          results.push(obj.hasOwnProperty("x"));
          results.push(obj.hasOwnProperty("z"));
          checkEval(results.join(','), "true,false");
        

;__ce.end(undefined);

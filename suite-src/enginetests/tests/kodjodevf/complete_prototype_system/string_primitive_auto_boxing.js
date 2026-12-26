/*---
description: js_interpreter complete_prototype_system::string_primitive_auto_boxing
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var str = "hello";
          var results = [];
          results.push(str.length);
          results.push(str.charAt(0));
          results.push(str.toUpperCase());
          checkEval(results.join('|'), "5|h|HELLO");
        

;__ce.end(undefined);

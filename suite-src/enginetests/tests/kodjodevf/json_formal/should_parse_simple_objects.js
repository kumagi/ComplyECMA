/*---
description: js_interpreter json_formal::should_parse_simple_objects
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.parse('{"name": "John", "age": 30}')
;
          var obj = JSON.parse('{"name": "John", "age": 30}');
          checkEval(obj.name, "John");
        
          var obj = JSON.parse('{"name": "John", "age": 30}');
          checkEval(obj.age, "30");
        

;__ce.end(undefined);

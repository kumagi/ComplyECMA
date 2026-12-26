/*---
description: js_interpreter json_replacer_reviver::should_process_nested_objects_with_reviver
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var jsonStr = '{"user":{"name":"Alice","details":{"age":25,"city":"Paris"}}}';
          
          var parsed = JSON.parse(jsonStr, function(key, value) {
            if (key === "age" && typeof value === "number") {
              return value + " years old";
            }
            if (key === "city") {
              return value.toUpperCase();
            }
            return value;
          });
          
          checkEval(parsed.user.details.age + " in " + parsed.user.details.city, "25 years old in PARIS");
        

;__ce.end(undefined);

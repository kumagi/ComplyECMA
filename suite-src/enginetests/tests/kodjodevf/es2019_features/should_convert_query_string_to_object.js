/*---
description: js_interpreter es2019_features::should_convert_query_string_to_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const params = [['name', 'John'], ['age', '30']];
          const query = Object.fromEntries(params);
          checkEval(query.name + '|' + query.age, "John|30");
        

;__ce.end(undefined);

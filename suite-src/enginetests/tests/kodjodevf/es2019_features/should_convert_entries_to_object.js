/*---
description: js_interpreter es2019_features::should_convert_entries_to_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const entries = [['name', 'John'], ['age', 30], ['city', 'NYC']];
          const obj = Object.fromEntries(entries);
          checkEval(obj.name + ',' + obj.age + ',' + obj.city, "John,30,NYC");
        

;__ce.end(undefined);

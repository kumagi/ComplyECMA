/*---
description: js_interpreter json_formal::should_parse_nested_structures
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var parsed = JSON.parse('{"person": {"name": "John", "age": 30}}');
          checkEval(parsed.person.name, "John");
        

;__ce.end(undefined);

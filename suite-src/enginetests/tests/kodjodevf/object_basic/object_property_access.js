/*---
description: js_interpreter object_basic::object_property_access
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var person = {
          name: "Alice",
          age: 25,
          city: "Paris"
        };
        checkEval(person.name, "Alice");
      

;__ce.end(undefined);

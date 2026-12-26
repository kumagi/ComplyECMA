/*---
description: js_interpreter object_basic::nested_objects
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var nested = {
          user: {
            name: "Bob",
            address: {
              street: "123 Main St",
              city: "New York"
            }
          },
          config: {
            debug: true,
            version: "1.0"
          }
        };
        checkEval(nested.user.address.city, "New York");
      

;__ce.end(undefined);

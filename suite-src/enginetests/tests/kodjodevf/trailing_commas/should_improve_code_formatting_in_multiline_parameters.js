/*---
description: js_interpreter trailing_commas::should_improve_code_formatting_in_multiline_parameters
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function createUser(
            name,
            email,
            age,
          ) {
            return name + ":" + email + ":" + age;
          }
          checkEval(createUser(
            "Alice",
            "alice@example.com",
            30,
          ), "Alice:alice@example.com:30");
        

;__ce.end(undefined);

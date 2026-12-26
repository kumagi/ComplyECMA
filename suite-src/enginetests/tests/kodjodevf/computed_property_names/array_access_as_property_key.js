/*---
description: js_interpreter computed_property_names::array_access_as_property_key
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const keys = ["first", "second"];
          const obj = {
            [keys[0]]: "value"
          };
          checkEval(obj.first, "value");
        

;__ce.end(undefined);

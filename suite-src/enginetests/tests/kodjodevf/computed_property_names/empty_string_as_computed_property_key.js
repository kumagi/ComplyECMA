/*---
description: js_interpreter computed_property_names::empty_string_as_computed_property_key
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            [""]: "emptyKey"
          };
          checkEval(obj[""], "emptyKey");
        

;__ce.end(undefined);

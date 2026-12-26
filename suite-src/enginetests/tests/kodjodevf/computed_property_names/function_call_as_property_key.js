/*---
description: js_interpreter computed_property_names::function_call_as_property_key
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function getKey() {
            return "computedKey";
          }
          const obj = {
            [getKey()]: "value"
          };
          checkEval(obj.computedKey, "value");
        

;__ce.end(undefined);

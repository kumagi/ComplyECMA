/*---
description: js_interpreter computed_property_names::Symbol_toStringTag_as_computed_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            [Symbol.toStringTag]: "CustomObject"
          };
          checkEval(obj[Symbol.toStringTag], "CustomObject");
        

;__ce.end(undefined);

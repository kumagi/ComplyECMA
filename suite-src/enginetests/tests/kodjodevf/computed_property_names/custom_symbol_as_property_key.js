/*---
description: js_interpreter computed_property_names::custom_symbol_as_property_key
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const sym = Symbol("customSymbol");
          const obj = {
            [sym]: "symbolValue"
          };
          checkEval(obj[sym], "symbolValue");
        

;__ce.end(undefined);

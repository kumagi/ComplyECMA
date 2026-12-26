/*---
description: js_interpreter es2022_complete::inherited_property_returns_false
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = Object.create({ inherited: true });
          obj.own = true;
          checkEval(Object.hasOwn(obj, 'inherited'), "false");
        

;__ce.end(undefined);

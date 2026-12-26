/*---
description: js_interpreter complete_prototype_system::constructor_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function MyConstructor() {}
          var obj = new MyConstructor();
          checkEval(obj.constructor === MyConstructor, "true");
        

;__ce.end(undefined);
